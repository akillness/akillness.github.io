/**
 * ReactBits.dev-inspired vanilla JS micro-interaction engine.
 * Zero external dependencies; respects prefers-reduced-motion and pointer capability.
 */

const SPOTLIGHT_SELECTOR = [
  '.post-preview',
  '.home-reading-paths a',
  '.home-intro',
  '.about-project',
  '.post-cta',
  '#related-posts .card',
  '.categories.card',
  '.home-signal-card',
  '.oss-card',
  '.visual-card',
  '.visual-side-card',
  '.visual-format-card',
  '.visual-track-card',
  '.visual-metric-card',
  '.visual-product-card'
].join(', ');

const TILT_SELECTOR = '[data-rb-tilt], .universe-stage, .about-hero__art';

const MAGNET_SELECTOR = [
  '[data-rb-magnet]',
  '.home-cta-primary',
  '.home-cta-secondary',
  '.topbar-portfolio-pill',
  '.mode-toggle',
  '#back-to-top',
  '.about-button',
  '.post-cta .btn'
].join(', ');

const CLICK_SPARK_SELECTOR = 'a, button, .post-preview, .post-tag, .tag, .char-pill';

const REVEAL_SELECTOR = [
  '.post-card',
  '.home-reading-paths li',
  '.home-feed-header',
  '.about-snapshot',
  '.about-project',
  '.about-roadmap__stop',
  '.oss-card',
  '.visual-card',
  '.visual-side-card',
  '.visual-format-card',
  '.visual-track-card',
  '.visual-metric-card',
  '.visual-product-card'
].join(', ');

const READING_PROGRESS_TARGET_SELECTOR = 'article[data-content-words], .post-header';

function matchesMedia(query) {
  return typeof window.matchMedia === 'function' && window.matchMedia(query).matches;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function initSpotlight(isFinePointer) {
  if (!isFinePointer) {
    return;
  }

  const elements = document.querySelectorAll(SPOTLIGHT_SELECTOR);

  elements.forEach((el) => {
    if (!el.hasAttribute('data-rb-spotlight')) {
      el.setAttribute('data-rb-spotlight', '');
    }

    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
      el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
      el.setAttribute('data-spot-active', 'true');
    });

    el.addEventListener('pointerleave', () => {
      el.removeAttribute('data-spot-active');
    });
  });
}

function initTilt(isFinePointer, prefersReducedMotion) {
  if (!isFinePointer || prefersReducedMotion) {
    return;
  }

  const elements = document.querySelectorAll(TILT_SELECTOR);
  const maxTiltDeg = 4.5;

  elements.forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      const normX = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
      const normY = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
      const tiltX = clamp(-normY * (maxTiltDeg * 2), -maxTiltDeg, maxTiltDeg);
      const tiltY = clamp(normX * (maxTiltDeg * 2), -maxTiltDeg, maxTiltDeg);
      const glareX = (normX + 0.5) * 100;
      const glareY = (normY + 0.5) * 100;

      el.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      el.style.setProperty('--glare-x', `${glareX.toFixed(1)}%`);
      el.style.setProperty('--glare-y', `${glareY.toFixed(1)}%`);
    });

    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
      el.style.setProperty('--glare-x', '50%');
      el.style.setProperty('--glare-y', '50%');
    });
  });
}

function initMagnet(isFinePointer, prefersReducedMotion) {
  if (!isFinePointer || prefersReducedMotion) {
    return;
  }

  const elements = document.querySelectorAll(MAGNET_SELECTOR);
  const maxOffsetPx = 4;

  elements.forEach((el) => {
    if (!el.hasAttribute('data-rb-magnet')) {
      el.setAttribute('data-rb-magnet', '');
    }

    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      const normX = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
      const normY = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
      const magX = clamp(normX * (maxOffsetPx * 2), -maxOffsetPx, maxOffsetPx);
      const magY = clamp(normY * (maxOffsetPx * 2), -maxOffsetPx, maxOffsetPx);

      el.style.setProperty('--mag-x', `${magX.toFixed(2)}px`);
      el.style.setProperty('--mag-y', `${magY.toFixed(2)}px`);
    });

    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    });
  });
}

function initClickSpark(prefersReducedMotion) {
  if (prefersReducedMotion) {
    return;
  }

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let sparks = [];
  const sparkCount = 8;
  const durationMs = 360;

  function resizeCanvas() {
    if (!canvas || !ctx) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function ensureCanvas() {
    if (canvas) {
      return canvas;
    }

    const existing = document.getElementById('rb-click-spark');
    canvas = existing || document.createElement('canvas');

    if (!existing) {
      canvas.id = 'rb-click-spark';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.pointerEvents = 'none';
      canvas.style.position = 'fixed';
      canvas.style.inset = '0';
      canvas.style.zIndex = '9999';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      document.body.appendChild(canvas);
    }

    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    return canvas;
  }

  function readAccentColors() {
    const styles = window.getComputedStyle(document.documentElement);
    const primary = styles.getPropertyValue('--accent-primary').trim() || '#e7692e';
    const secondary = styles.getPropertyValue('--accent-secondary').trim() || '#1f7a72';

    return [primary, secondary];
  }

  function render(now) {
    if (!ctx || !canvas) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const alive = [];

    for (let i = 0; i < sparks.length; i += 1) {
      const spark = sparks[i];
      const elapsed = now - spark.startTime;

      if (elapsed >= durationMs) {
        continue;
      }

      const progress = elapsed / durationMs;
      const eased = 1 - Math.pow(1 - progress, 3);
      const innerDist = 6 + eased * spark.distance;
      const outerDist = innerDist + spark.length * (1 - progress);
      const cos = Math.cos(spark.angle);
      const sin = Math.sin(spark.angle);

      ctx.save();
      ctx.globalAlpha = 1 - progress;
      ctx.strokeStyle = spark.color;
      ctx.lineWidth = 2 * (1 - progress * 0.45);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(spark.x + cos * innerDist, spark.y + sin * innerDist);
      ctx.lineTo(spark.x + cos * outerDist, spark.y + sin * outerDist);
      ctx.stroke();
      ctx.restore();

      alive.push(spark);
    }

    sparks = alive;

    if (sparks.length > 0) {
      rafId = window.requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      rafId = null;
    }
  }

  document.addEventListener('click', (event) => {
    if (event.clientX === 0 && event.clientY === 0) {
      return;
    }

    const target = event.target instanceof Element ? event.target.closest(CLICK_SPARK_SELECTOR) : null;

    if (!target) {
      return;
    }

    if (!ensureCanvas() || !ctx) {
      return;
    }

    const colors = readAccentColors();
    const now = window.performance ? window.performance.now() : Date.now();
    const baseAngle = Math.random() * Math.PI * 2;

    for (let i = 0; i < sparkCount; i += 1) {
      sparks.push({
        x: event.clientX,
        y: event.clientY,
        angle: baseAngle + (i * Math.PI * 2) / sparkCount,
        distance: 20 + (i % 2) * 8,
        length: 8 + (i % 2) * 3,
        color: colors[i % colors.length],
        startTime: now
      });
    }

    if (rafId === null) {
      rafId = window.requestAnimationFrame(render);
    }
  });
}

function initReveal(prefersReducedMotion) {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    return;
  }

  const elements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));

  if (elements.length === 0) {
    return;
  }

  const pending = new Set();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;

  elements.forEach((el, index) => {
    const delayMs = (index % 6) * 45;

    el.setAttribute('data-rb-reveal', '');
    el.style.setProperty('--rb-delay', `${delayMs}ms`);

    const rect = el.getBoundingClientRect();

    if (rect.top < viewportHeight + 60) {
      el.classList.add('is-visible');
      el.style.setProperty('--rb-delay', '0ms');
    } else {
      pending.add(el);
    }
  });

  document.documentElement.classList.add('rb-fx-ready');

  if (pending.size === 0) {
    return;
  }

  let scrollScheduled = false;
  let observer = null;

  function clearDelayLater(el) {
    const raw = el.style.getPropertyValue('--rb-delay');
    const delayMs = parseFloat(raw) || 0;

    window.setTimeout(() => {
      el.style.setProperty('--rb-delay', '0ms');
    }, delayMs + 560);
  }

  function teardown() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }

    window.removeEventListener('scroll', onScroll);
  }

  function reveal(el) {
    if (!pending.has(el)) {
      return;
    }

    pending.delete(el);
    el.classList.add('is-visible');
    clearDelayLater(el);

    if (observer) {
      observer.unobserve(el);
    }

    if (pending.size === 0) {
      teardown();
    }
  }

  function sweep() {
    scrollScheduled = false;
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;
    const threshold = vh + 80;

    Array.from(pending).forEach((el) => {
      if (el.getBoundingClientRect().top < threshold) {
        reveal(el);
      }
    });
  }

  function onScroll() {
    if (!scrollScheduled) {
      scrollScheduled = true;
      window.requestAnimationFrame(sweep);
    }
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: '0px 0px -16px 0px'
    }
  );

  pending.forEach((el) => observer.observe(el));
  window.addEventListener('scroll', onScroll, { passive: true });
}

function parseCountSpec(el) {
  const rawAttr = (el.getAttribute('data-rb-count') || '').trim();
  const source = rawAttr || (el.textContent || '').trim();
  const match = source.match(/^([^\d.-]*)([-+]?[\d,]*\.?\d+)(.*)$/);

  if (!match) {
    return null;
  }

  const numericStr = match[2].replace(/,/g, '');
  const target = parseFloat(numericStr);

  if (!Number.isFinite(target)) {
    return null;
  }

  const decimalIdx = numericStr.indexOf('.');
  const decimals = decimalIdx === -1 ? 0 : numericStr.length - decimalIdx - 1;
  const useGrouping = match[2].includes(',');
  const prefix = el.getAttribute('data-rb-prefix') || match[1] || '';
  const suffix = el.getAttribute('data-rb-suffix') || match[3] || '';

  return { target, decimals, useGrouping, prefix, suffix };
}

function formatCountValue(value, spec) {
  const fixed = spec.decimals > 0 ? value.toFixed(spec.decimals) : String(Math.round(value));

  if (!spec.useGrouping) {
    return `${spec.prefix}${fixed}${spec.suffix}`;
  }

  const parts = fixed.split('.');
  const integer = Number(parts[0]).toLocaleString('en-US');
  const formatted = parts.length > 1 ? `${integer}.${parts[1]}` : integer;

  return `${spec.prefix}${formatted}${spec.suffix}`;
}

function initCountUp(prefersReducedMotion) {
  const elements = Array.from(document.querySelectorAll('[data-rb-count]'));

  if (elements.length === 0) {
    return;
  }

  const durationMs = 750;

  function animateElement(el, spec) {
    const startTime = window.performance ? window.performance.now() : Date.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = clamp(elapsed / durationMs, 0, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = spec.target * eased;

      el.textContent = formatCountValue(current, spec);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = formatCountValue(spec.target, spec);
      }
    }

    window.requestAnimationFrame(step);
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => {
      const spec = parseCountSpec(el);

      if (spec) {
        el.textContent = formatCountValue(spec.target, spec);
      }
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const el = entry.target;
        const spec = parseCountSpec(el);

        observer.unobserve(el);

        if (spec) {
          animateElement(el, spec);
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach((el) => {
    if (parseCountSpec(el)) {
      observer.observe(el);
    }
  });
}

function initReadingProgress() {
  if (!document.querySelector(READING_PROGRESS_TARGET_SELECTOR)) {
    return;
  }

  let bar = document.getElementById('rb-reading-progress');

  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'rb-reading-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
  }

  let scheduled = false;

  function update() {
    scheduled = false;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;

    bar.style.setProperty('--rb-progress', progress.toFixed(4));
  }

  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  update();
}

function runAll() {
  const prefersReducedMotion = matchesMedia('(prefers-reduced-motion: reduce)');
  const isFinePointer = matchesMedia('(hover: hover) and (pointer: fine)');

  initSpotlight(isFinePointer);
  initTilt(isFinePointer, prefersReducedMotion);
  initMagnet(isFinePointer, prefersReducedMotion);
  initClickSpark(prefersReducedMotion);
  initReveal(prefersReducedMotion);
  initCountUp(prefersReducedMotion);
  initReadingProgress();
}

export function initReactBitsFx() {
  if (typeof window === 'undefined' || window.__rbFxInit) {
    return;
  }

  window.__rbFxInit = true;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAll, { once: true });
  } else {
    runAll();
  }
}
