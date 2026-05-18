/**
 * Roamerati - Home Page JavaScript
 */

(function() {
  'use strict';

  // ===== Route Demo Section =====
  var demoFrom = document.getElementById('demo-from');
  var demoTo = document.getElementById('demo-to');
  var demoBtn = document.getElementById('demo-btn');
  var demoViz = document.getElementById('demo-viz');
  var demoGems = document.getElementById('demo-gems');
  var routeChips = document.querySelectorAll('.route-chip');

  function activateRoute(routeKey) {
    if (window.RouteMap && demoViz && demoGems) {
      var data = window.RouteMap.drawRoute(routeKey, demoViz);
      window.RouteMap.populateGemCards(routeKey, demoGems);

      // Update inputs
      if (demoFrom && demoTo && data) {
        demoFrom.value = data.origin;
        demoTo.value = data.destination;
      }

      // Update active chip
      routeChips.forEach(function(chip) {
        chip.classList.remove('active');
        if (chip.getAttribute('data-route') === routeKey) {
          chip.classList.add('active');
        }
      });
    }
  }

  // Route chips click
  routeChips.forEach(function(chip) {
    chip.addEventListener('click', function() {
      var routeKey = this.getAttribute('data-route');
      activateRoute(routeKey);
    });
  });

  // Discover button click
  if (demoBtn) {
    demoBtn.addEventListener('click', function() {
      var from = demoFrom ? demoFrom.value : '';
      var to = demoTo ? demoTo.value : '';

      if (from && to && window.RouteMap) {
        var matched = window.RouteMap.matchRoute(from, to);
        activateRoute(matched);
      } else if (window.RouteMap) {
        activateRoute('mysuru-coorg');
      }
    });
  }

  // Hero search: try examples
  var heroExamples = document.querySelectorAll('.hero__search-examples a');
  heroExamples.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var text = this.textContent;
      var parts = text.split(' \u2192 ');
      if (parts.length === 2) {
        var heroFrom = document.getElementById('hero-from');
        var heroTo = document.getElementById('hero-to');
        if (heroFrom) heroFrom.value = parts[0].trim();
        if (heroTo) heroTo.value = parts[1].trim();
      }
    });
  });

})();
