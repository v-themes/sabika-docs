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
