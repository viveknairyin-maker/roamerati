/**
 * Roamerati - Animations JavaScript
 * Number counters, route line SVG draw, gem pin sequential reveal
 */

(function() {
  'use strict';

  // ===== 1. Number counter animation =====
  function animateCounter(el, target, duration, suffix) {
    var start = 0;
    var startTime = null;
    suffix = suffix || '';

    function easeOutQuad(t) {
      return t * (2 - t);
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = easeOutQuad(progress);
      var current = Math.floor(eased * target);

      el.textContent = current.toLocaleString() + suffix;

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }

    window.requestAnimationFrame(step);
  }

  // Observe stat numbers
  var statNumbers = document.querySelectorAll('[data-count]');

  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-count'), 10);
          var suffix = el.getAttribute('data-suffix') || '';
          var duration = parseInt(el.getAttribute('data-duration'), 10) || 1500;

          animateCounter(el, target, duration, suffix);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function(el) {
      counterObserver.observe(el);
    });
  } else {
    // Fallback: just show the number
    statNumbers.forEach(function(el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      el.textContent = target.toLocaleString() + suffix;
    });
  }

  // ===== 2. Route line SVG draw animation =====
  function animateRouteLine(svgElement) {
    var path = svgElement.querySelector('.route-line');
    if (!path) return;

    var length = path.getTotalLength();
    path.style.setProperty('--path-length', length);
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;

    // Trigger reflow
    path.getBoundingClientRect();

    path.classList.add('animate');

    // Reveal pins after line draws
    var pins = svgElement.querySelectorAll('.gem-pin');
    pins.forEach(function(pin, i) {
      setTimeout(function() {
        pin.classList.add('animate');
      }, 1500 + (i * 200));
    });
  }

  // Observe route SVGs
  var routeSvgs = document.querySelectorAll('.route-svg-animated');

  if ('IntersectionObserver' in window) {
    var routeObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateRouteLine(entry.target);
          routeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    routeSvgs.forEach(function(svg) {
      routeObserver.observe(svg);
    });
  } else {
    routeSvgs.forEach(function(svg) {
      animateRouteLine(svg);
    });
  }

  // ===== 3. Gem pin sequential reveal (general) =====
  function revealGemPins(container) {
    var pins = container.querySelectorAll('.gem-pin');
    pins.forEach(function(pin, i) {
      setTimeout(function() {
        pin.classList.add('animate');
      }, i * 200);
    });
  }

  var pinContainers = document.querySelectorAll('.pin-container');

  if ('IntersectionObserver' in window) {
    var pinObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          revealGemPins(entry.target);
          pinObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    pinContainers.forEach(function(container) {
      pinObserver.observe(container);
    });
  }

  // ===== 4. Hero route animation auto-trigger =====
  var heroSvg = document.querySelector('.hero__illustration svg');
  if (heroSvg) {
    // Wait for page load then animate
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        setTimeout(function() {
          var path = heroSvg.querySelector('.route-line');
          if (path) {
            var length = path.getTotalLength();
            path.style.setProperty('--path-length', length);
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
            path.getBoundingClientRect();
            path.classList.add('animate');

            // Reveal floating cards
            var floatCards = document.querySelectorAll('.float-card');
            floatCards.forEach(function(card, i) {
              setTimeout(function() {
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                // Force reflow
                card.getBoundingClientRect();
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
              }, 1600 + (i * 150));
            });
          }
        }, 400);
      });
    } else {
      setTimeout(function() {
        var path = heroSvg.querySelector('.route-line');
        if (path) {
          var length = path.getTotalLength();
          path.style.setProperty('--path-length', length);
          path.style.strokeDasharray = length;
          path.style.strokeDashoffset = length;
          path.getBoundingClientRect();
          path.classList.add('animate');
        }
      }, 400);
    }
  }

})();
