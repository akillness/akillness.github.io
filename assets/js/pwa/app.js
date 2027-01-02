---
layout: compress
permalink: /assets/js/dist/:basename.min.js
---

if ('serviceWorker' in navigator) {
  const isEnabled = '{{ site.pwa.enabled }}' === 'true';

  if (isEnabled) {
    const swUrl = '{{ '/sw.min.js' | relative_url }}';
    const notificationEl = document.getElementById('notification');
    const btnRefresh = notificationEl ? notificationEl.querySelector('.toast-body > button') : null;
    const btnClose = notificationEl ? notificationEl.querySelector('.btn-close') : null;
    const originalBtnLabel = btnRefresh ? btnRefresh.textContent : '';
    let activeRegistration = null;
    let refreshing = false;
    let updating = false;
    let reloadFallbackTimer = null;
    let lastUpdateCheck = 0;

    function getBootstrapToast() {
      if (notificationEl && window.bootstrap && window.bootstrap.Toast) {
        return window.bootstrap.Toast.getOrCreateInstance(notificationEl);
      }
      return null;
    }

    function showToast() {
      if (!notificationEl) {
        return;
      }
      const instance = getBootstrapToast();
      if (instance && typeof instance.show === 'function') {
        instance.show();
      } else if (window.$ && typeof window.$.fn === 'object' && typeof window.$.fn.toast === 'function') {
        window.$(notificationEl).toast('show');
      }
      notificationEl.classList.remove('hide');
      notificationEl.classList.add('show');
    }

    function hideToast() {
      if (!notificationEl) {
        return;
      }
      const instance = getBootstrapToast();
      if (instance && typeof instance.hide === 'function') {
        instance.hide();
      } else if (window.$ && typeof window.$.fn === 'object' && typeof window.$.fn.toast === 'function') {
        window.$(notificationEl).toast('hide');
      }
      notificationEl.classList.remove('show', 'showing');
    }

    function triggerReload() {
      if (refreshing) {
        return;
      }
      refreshing = true;
      if (reloadFallbackTimer !== null) {
        window.clearTimeout(reloadFallbackTimer);
        reloadFallbackTimer = null;
      }
      window.location.reload();
    }

    function scheduleFallbackReload(delayMs) {
      if (reloadFallbackTimer !== null) {
        window.clearTimeout(reloadFallbackTimer);
      }
      reloadFallbackTimer = window.setTimeout(triggerReload, delayMs);
    }

    function watchInstalling(worker, registration) {
      if (!worker || typeof worker.addEventListener !== 'function') {
        return;
      }
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
          if (updating) {
            worker.postMessage('SKIP_WAITING');
            scheduleFallbackReload(1500);
          } else {
            showToast();
          }
        } else if (registration && registration.waiting && navigator.serviceWorker.controller && !updating) {
          showToast();
        }
      });
    }

    function resolveRegistration() {
      if (activeRegistration) {
        return Promise.resolve(activeRegistration);
      }
      if (typeof navigator.serviceWorker.getRegistration === 'function') {
        return navigator.serviceWorker.getRegistration().catch(() => null);
      }
      return Promise.resolve(null);
    }

    function applyUpdate() {
      if (updating) {
        return;
      }
      updating = true;

      if (btnRefresh) {
        btnRefresh.disabled = true;
        btnRefresh.setAttribute('aria-busy', 'true');
        btnRefresh.textContent = 'Updating...';
      }

      resolveRegistration()
        .then((reg) => {
          if (reg && reg.waiting) {
            reg.waiting.postMessage('SKIP_WAITING');
            scheduleFallbackReload(1500);
            return;
          }
          if (reg && reg.installing) {
            watchInstalling(reg.installing, reg);
            scheduleFallbackReload(2500);
            return;
          }
          const check = reg && typeof reg.update === 'function' ? reg.update() : Promise.resolve();
          Promise.resolve(check)
            .catch(() => undefined)
            .then(() => {
              if (reg && reg.waiting) {
                reg.waiting.postMessage('SKIP_WAITING');
                scheduleFallbackReload(1500);
              } else {
                triggerReload();
              }
            });
        })
        .catch(() => {
          if (btnRefresh) {
            btnRefresh.disabled = false;
            btnRefresh.removeAttribute('aria-busy');
            btnRefresh.textContent = originalBtnLabel;
          }
          triggerReload();
        });
    }

    if (btnClose) {
      btnClose.addEventListener('click', hideToast);
    }

    if (btnRefresh) {
      btnRefresh.addEventListener('click', applyUpdate);
    }

    navigator.serviceWorker
      .register(swUrl)
      .then((registration) => {
        activeRegistration = registration;

        {% comment %}In case the user ignores the notification{% endcomment %}
        if (registration.waiting) {
          showToast();
        }

        if (registration.installing) {
          watchInstalling(registration.installing, registration);
        }

        registration.addEventListener('updatefound', () => {
          watchInstalling(registration.installing, registration);
        });

        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState !== 'visible') {
            return;
          }
          const now = Date.now();
          if (now - lastUpdateCheck < 60000) {
            return;
          }
          lastUpdateCheck = now;
          if (typeof registration.update === 'function') {
            registration.update().catch(() => undefined);
          }
        });
      })
      .catch(() => undefined);

    {% comment %}Detect controller change and refresh all the opened tabs{% endcomment %}
    navigator.serviceWorker.addEventListener('controllerchange', triggerReload);
  } else {
    navigator.serviceWorker.getRegistrations().then(function (registrations) {
      for (let registration of registrations) {
        registration.unregister();
      }
    });
  }
}
