import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const read = (path) => fs.readFileSync(new URL(path, `${new URL(`file://${root}/`).href}`), 'utf8');

const worker = read('assets/js/pwa/sw.js');
const notFound = read('assets/404.html');
const appJs = read('assets/js/pwa/app.js');
const commonsScss = read('_sass/addon/commons.scss');
const jeobtsCss = read('assets/css/jeobts.css');
const headHtml = read('_includes/head.html');
const jsSelectorHtml = read('_includes/js-selector.html');

function compressAppJs(source, { pwaEnabled = 'true', swUrl = '/sw.min.js' } = {}) {
  return source
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/\{%\s*comment\s*%\}[\s\S]*?\{%\s*endcomment\s*%\}/g, '')
    .replace(/\{\{\s*site\.pwa\.enabled\s*\}\}/g, pwaEnabled)
    .replace(/\{\{\s*'\/sw\.min\.js'\s*\|\s*relative_url\s*\}\}/g, swUrl)
    .replace(/\s+/g, ' ')
    .trim();
}

function makeClassList() {
  const set = new Set();
  return {
    add: (...names) => names.forEach((n) => set.add(n)),
    remove: (...names) => names.forEach((n) => set.delete(n)),
    contains: (name) => set.has(name),
    list: () => Array.from(set)
  };
}

function makeElement(textContent = '') {
  const listeners = new Map();
  const attrs = new Map();
  return {
    textContent,
    disabled: false,
    classList: makeClassList(),
    addEventListener(type, fn) {
      const list = listeners.get(type) || [];
      list.push(fn);
      listeners.set(type, list);
    },
    dispatch(type) {
      for (const fn of listeners.get(type) || []) {
        fn();
      }
    },
    setAttribute(name, value) {
      attrs.set(name, value);
    },
    getAttribute(name) {
      return attrs.get(name);
    },
    removeAttribute(name) {
      attrs.delete(name);
    }
  };
}

function createHarness({ waiting = null, installing = null, controller = {} } = {}) {
  const btnRefresh = makeElement('Update');
  const btnClose = makeElement('');
  const notificationEl = makeElement('');
  notificationEl.querySelector = (selector) => {
    if (selector === '.toast-body > button') return btnRefresh;
    if (selector === '.btn-close') return btnClose;
    return null;
  };

  const docListeners = new Map();
  const swListeners = new Map();
  const regListeners = new Map();
  const posted = [];
  const timers = new Map();
  let nextTimerId = 1;
  let reloadCount = 0;
  let updateCallCount = 0;

  const registration = {
    waiting,
    installing,
    addEventListener(type, fn) {
      const list = regListeners.get(type) || [];
      list.push(fn);
      regListeners.set(type, list);
    },
    update() {
      updateCallCount += 1;
      return Promise.resolve();
    }
  };

  const navigatorObj = {
    serviceWorker: {
      controller,
      register: () => Promise.resolve(registration),
      getRegistration: () => Promise.resolve(registration),
      getRegistrations: () => Promise.resolve([registration]),
      addEventListener(type, fn) {
        const list = swListeners.get(type) || [];
        list.push(fn);
        swListeners.set(type, list);
      }
    }
  };

  const windowObj = {
    location: {
      reload() {
        reloadCount += 1;
      }
    },
    setTimeout(fn, delay) {
      const id = nextTimerId++;
      timers.set(id, { fn, delay });
      return id;
    },
    clearTimeout(id) {
      timers.delete(id);
    },
    bootstrap: {
      Toast: {
        getOrCreateInstance(el) {
          return {
            show() {
              el.classList.add('show');
            },
            hide() {
              el.classList.remove('show');
            }
          };
        }
      }
    }
  };

  const documentObj = {
    visibilityState: 'visible',
    getElementById(id) {
      return id === 'notification' ? notificationEl : null;
    },
    addEventListener(type, fn) {
      const list = docListeners.get(type) || [];
      list.push(fn);
      docListeners.set(type, list);
    }
  };

  const code = compressAppJs(appJs);
  vm.runInNewContext(code, {
    window: windowObj,
    document: documentObj,
    navigator: navigatorObj,
    Date,
    Promise
  });

  return {
    notificationEl,
    btnRefresh,
    btnClose,
    registration,
    posted,
    getReloadCount: () => reloadCount,
    getUpdateCallCount: () => updateCallCount,
    getPendingTimers: () => Array.from(timers.values()),
    fireControllerChange() {
      for (const fn of swListeners.get('controllerchange') || []) {
        fn();
      }
    },
    runTimers() {
      for (const [id, timer] of Array.from(timers.entries())) {
        timers.delete(id);
        timer.fn();
      }
    },
    flushPromises: () => new Promise((resolve) => setImmediate(resolve))
  };
}

test('service worker migrates stale clients once and claims open tabs', () => {
  assert.match(worker, /navigationMigrationCacheName = 'chirpy-navigation-network-v1'/);
  assert.match(worker, /!keyList\.includes\(navigationMigrationCacheName\)/);
  assert.match(worker, /self\.skipWaiting\(\)/);
  assert.match(worker, /self\.clients\.claim\(\)/);
  assert.match(worker, /activeCaches = new Set\(\[swconf\.cacheName, runtimeCacheName, navigationMigrationCacheName\]\)/);
});

test('HTML navigation is network-first with an offline cache fallback', () => {
  const navigationBranch = worker.match(/if \(event\.request\.mode === 'navigate'\) \{([\s\S]*?)\n  \}\n\n  event\.respondWith/)?.[1];
  assert.ok(navigationBranch, 'navigation-specific fetch branch is missing');
  assert.ok(
    navigationBranch.indexOf('fetch(event.request)') < navigationBranch.indexOf('caches.match(event.request)'),
    'navigation must try the network before its cache fallback'
  );
});

test('404 page explains retirement and offers maintained recovery routes', () => {
  assert.match(notFound, /^robots: noindex, follow$/m);
  assert.match(notFound, /older imported and translated articles/);
  for (const route of ["'/'", "'/start-here/'", "'/archives/'", "'/categories/'"]) {
    assert.ok(notFound.includes(route), `missing 404 recovery route ${route}`);
  }
});

test('update toast is globally elevated above #main-wrapper with dark-mode close button contrast', () => {
  const notifBlock = commonsScss.match(/#notification \{[\s\S]*?\n\}/)?.[0];
  assert.ok(notifBlock, '#notification block missing in _sass/addon/commons.scss');
  assert.match(notifBlock, /z-index:\s*1090;/);
  assert.match(notifBlock, /html\[data-mode='dark'\] & \.toast-header \.btn-close/);
  assert.match(notifBlock, /filter:\s*invert\(1\)/);
  assert.doesNotMatch(jeobtsCss, /#notification\.toast\.show/);
});

test('head.html and js-selector.html cache-bust stylesheet and app.min.js', () => {
  assert.match(headHtml, /jekyll-theme-chirpy\.css' \| relative_url \}\}\?v=[^"]+/);
  assert.match(jsSelectorHtml, /app\.min\.js' \| prepend: js_dist \| relative_url \}\}\?v=[^"]+/);
});

test('app.js has no line comments and runs cleanly when compressed', () => {
  const withoutFrontMatter = appJs.replace(/^---[\s\S]*?---\s*/, '');
  assert.doesNotMatch(withoutFrontMatter, /(^|\s)\/\//m);
  assert.doesNotThrow(() => new vm.Script(compressAppJs(appJs)));
});

test('app.js shows update toast, posts SKIP_WAITING, and reloads exactly once on controllerchange', async () => {
  const messages = [];
  const waiting = { postMessage: (msg) => messages.push(msg) };
  const harness = createHarness({ waiting });

  await harness.flushPromises();
  assert.ok(harness.notificationEl.classList.contains('show'));

  harness.btnRefresh.dispatch('click');
  await harness.flushPromises();

  assert.deepEqual(messages, ['SKIP_WAITING']);
  assert.equal(harness.btnRefresh.disabled, true);
  assert.equal(harness.btnRefresh.getAttribute('aria-busy'), 'true');
  assert.equal(harness.getReloadCount(), 0);

  harness.fireControllerChange();
  harness.fireControllerChange();
  harness.runTimers();
  assert.equal(harness.getReloadCount(), 1);
});

test('app.js falls back to reload timer when controllerchange does not fire or waiting is null', async () => {
  const waitingHarness = createHarness({ waiting: { postMessage() {} } });
  await waitingHarness.flushPromises();
  waitingHarness.btnRefresh.dispatch('click');
  await waitingHarness.flushPromises();
  assert.equal(waitingHarness.getPendingTimers().length, 1);
  waitingHarness.runTimers();
  assert.equal(waitingHarness.getReloadCount(), 1);

  const nullWaitingHarness = createHarness({ waiting: null });
  await nullWaitingHarness.flushPromises();
  nullWaitingHarness.btnRefresh.dispatch('click');
  await nullWaitingHarness.flushPromises();
  await nullWaitingHarness.flushPromises();
  assert.equal(nullWaitingHarness.getUpdateCallCount(), 1);
  assert.equal(nullWaitingHarness.getReloadCount(), 1);
});

test('app.js close button hides the update toast', async () => {
  const harness = createHarness({ waiting: { postMessage() {} } });
  await harness.flushPromises();
  assert.ok(harness.notificationEl.classList.contains('show'));
  harness.btnClose.dispatch('click');
  assert.ok(!harness.notificationEl.classList.contains('show'));
});
