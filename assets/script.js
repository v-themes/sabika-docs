(function () {
  'use strict';

  function fallbackCopy(text) {
    var input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.insetInlineStart = '-9999px';
    document.body.appendChild(input);
    input.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(input);
    return ok;
  }

  // Copy email button
  var copyButtons = Array.prototype.slice.call(document.querySelectorAll('[data-copy]'));
  copyButtons.forEach(function (button) {
    var timer = null;
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-copy');
      var copiedLabel = button.getAttribute('data-copied-label') || 'تم النسخ';
      var feedbackId = button.getAttribute('data-feedback-target');
      var feedback = feedbackId ? document.getElementById(feedbackId) : null;

      function announce() {
        if (feedback) {
          feedback.textContent = copiedLabel;
        }
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          if (feedback) {
            feedback.textContent = '';
          }
        }, 2500);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(announce, function () {
          if (fallbackCopy(value)) {
            announce();
          }
        });
      } else if (fallbackCopy(value)) {
        announce();
      }
    });
  });

  // Settings group filter
  var settingBtns = Array.prototype.slice.call(document.querySelectorAll('[data-settings-filter]'));
  var settingGroups = Array.prototype.slice.call(document.querySelectorAll('.settings-group[data-group-id]'));
  settingBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-settings-filter');
      settingBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      settingGroups.forEach(function (group) {
        var id = group.getAttribute('data-group-id');
        group.hidden = target !== 'all' && id !== target;
      });
    });
  });

  // Home components category filter
  var compBtns = Array.prototype.slice.call(document.querySelectorAll('[data-comp-filter]'));
  var compCards = Array.prototype.slice.call(document.querySelectorAll('.component-slab[data-category]'));
  compBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-comp-filter');
      compBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      compCards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        card.hidden = target !== 'all' && cat !== target;
      });
    });
  });

  // Expand / collapse all visible component field drawers
  var toggleAllBtn = document.querySelector('[data-toggle-all-fields]');
  if (toggleAllBtn) {
    var allOpen = false;
    toggleAllBtn.addEventListener('click', function () {
      allOpen = !allOpen;
      var drawers = Array.prototype.slice.call(document.querySelectorAll('.component-slab:not([hidden]) .fields-drawer'));
      drawers.forEach(function (d) {
        d.open = allOpen;
      });
      toggleAllBtn.textContent = allOpen ? 'طيّ كل الحقول' : 'عرض كل الحقول';
      toggleAllBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
    });
  }

  // Back-to-index button visibility
  var backBtn = document.querySelector('.back-to-index');
  var indexEl = document.getElementById('index');
  if (!backBtn) {
    return;
  }

  if (!indexEl || !('IntersectionObserver' in window)) {
    backBtn.classList.add('is-visible');
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      var entry = entries[0];
      if (!entry.isIntersecting && entry.boundingClientRect.bottom < 0) {
        backBtn.classList.add('is-visible');
      } else {
        backBtn.classList.remove('is-visible');
      }
    },
    { threshold: 0 }
  );

  observer.observe(indexEl);
})();
