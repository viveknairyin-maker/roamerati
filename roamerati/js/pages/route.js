/**
 * Roamerati - Route Discovery Page JavaScript
 */

(function() {
  'use strict';

  var routeFrom = document.getElementById('route-from');
  var routeTo = document.getElementById('route-to');
  var routeBtn = document.getElementById('route-discover-btn');
  var routeResults = document.getElementById('route-results');
  var routeViz = document.getElementById('route-map-viz');
  var routeSummary = document.getElementById('route-summary');
  var gemDetailRow = document.getElementById('gem-detail-row');
  var gemSheet = document.getElementById('gem-sheet');
  var gemSheetClose = document.getElementById('gem-sheet-close');
  var gemSheetContent = document.getElementById('gem-sheet-content');
  var routeChips = document.querySelectorAll('.route-chip');

  function showRouteResults(routeKey) {
    if (!window.RouteMap) return;

    // Show results section
    if (routeResults) {
      routeResults.classList.add('active');
      routeResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Draw route on map
    if (routeViz) {
      window.RouteMap.drawRoute(routeKey, routeViz);
    }

    // Update summary panel
    if (routeSummary) {
      window.RouteMap.updateRouteSummary(routeKey, routeSummary);
    }

    // Populate gem detail cards
    if (gemDetailRow) {
      populateGemDetailCards(routeKey);
    }

    // Update chips
    routeChips.forEach(function(chip) {
      chip.classList.remove('active');
      if (chip.getAttribute('data-route') === routeKey) {
        chip.classList.add('active');
      }
    });
  }

  function populateGemDetailCards(routeKey) {
    var data = window.RouteMap.data[routeKey];
    if (!data || !gemDetailRow) return;

    gemDetailRow.innerHTML = '';

    data.gems.forEach(function(gem) {
      var card = document.createElement('div');
      card.className = 'gem-detail-card';

      var starIcon = '<svg viewBox="0 0 24 24" width="14" height="14" fill="#D4A017"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01z"/></svg>';

      card.innerHTML =
        '<div class="gem-detail-card__category">' +
          '<span class="tag tag--green">' + gem.category + '</span>' +
        '</div>' +
        '<h4 class="gem-detail-card__title">' + gem.name + '</h4>' +
        '<p class="gem-detail-card__detour">' + gem.distance + '</p>' +
        '<div class="star-rating" style="margin-bottom:12px;">' + starIcon + ' 4.7</div>' +
        '<div class="gem-detail-card__actions">' +
          '<button class="btn btn--secondary btn--sm" onclick="showGemDetail(\'' + gem.name + '\')">Details</button>' +
          '<button class="btn btn--primary btn--sm">Add to Route</button>' +
        '</div>';

      gemDetailRow.appendChild(card);
    });
  }

  // Show gem detail in bottom sheet
  window.showGemDetail = function(gemName) {
    if (!gemSheet || !gemSheetContent) return;

    gemSheetContent.innerHTML =
      '<h4 style="font-size:18px;font-weight:700;margin-bottom:8px;">' + gemName + '</h4>' +
      '<p style="font-size:14px;color:#666;line-height:1.7;margin-bottom:16px;">' +
        'A beautiful hidden gem waiting to be discovered along your route. ' +
        'Add this stop to make your journey unforgettable.' +
      '</p>' +
      '<button class="btn btn--primary" style="width:100%;">Add to My Route</button>';

    gemSheet.classList.add('active');
  };

  // Close gem sheet
  if (gemSheetClose) {
    gemSheetClose.addEventListener('click', function() {
      gemSheet.classList.remove('active');
    });
  }

  // Route chips
  routeChips.forEach(function(chip) {
    chip.addEventListener('click', function() {
      var routeKey = this.getAttribute('data-route');
      var data = window.RouteMap.data[routeKey];
      if (data) {
        if (routeFrom) routeFrom.value = data.origin;
        if (routeTo) routeTo.value = data.destination;
      }
      showRouteResults(routeKey);
    });
  });

  // Discover button
  if (routeBtn) {
    routeBtn.addEventListener('click', function() {
      var from = routeFrom ? routeFrom.value : '';
      var to = routeTo ? routeTo.value : '';

      if (from && to && window.RouteMap) {
        var matched = window.RouteMap.matchRoute(from, to);
        showRouteResults(matched);
      }
    });
  }

})();
