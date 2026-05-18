/**
 * Roamerati - Explore Page JavaScript
 * Filter functionality, search, debounce
 */

(function() {
  'use strict';

  var searchInput = document.getElementById('explore-search');
  var categoryCheckboxes = document.querySelectorAll('.filter-category');
  var regionSelect = document.getElementById('filter-region');
  var sortSelect = document.getElementById('filter-sort');
  var offbeatToggle = document.getElementById('filter-offbeat');
  var gemCards = document.querySelectorAll('.gem-card[data-category]');
  var resultsCount = document.getElementById('results-count');
  var loadMoreBtn = document.getElementById('load-more');

  var debounceTimer;

  function debounce(fn, ms) {
    return function() {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(fn, ms);
    };
  }

  function filterGems() {
    var searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    var selectedCategories = [];

    categoryCheckboxes.forEach(function(cb) {
      if (cb.checked) {
        selectedCategories.push(cb.value.toLowerCase());
      }
    });

    var selectedRegion = regionSelect ? regionSelect.value.toLowerCase() : '';
    var isOffbeat = offbeatToggle ? offbeatToggle.checked : false;
    var visibleCount = 0;

    gemCards.forEach(function(card) {
      var name = card.getAttribute('data-name') || '';
      var category = card.getAttribute('data-category') || '';
      var region = card.getAttribute('data-region') || '';
      var isOffbeatCard = card.getAttribute('data-offbeat') === 'true';

      var matchesSearch = !searchTerm || name.toLowerCase().indexOf(searchTerm) !== -1;
      var matchesCategory = !selectedCategories.length || selectedCategories.indexOf(category.toLowerCase()) !== -1;
      var matchesRegion = !selectedRegion || region.toLowerCase() === selectedRegion;
      var matchesOffbeat = !isOffbeat || isOffbeatCard;

      if (matchesSearch && matchesCategory && matchesRegion && matchesOffbeat) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (resultsCount) {
      resultsCount.textContent = visibleCount + ' gem' + (visibleCount !== 1 ? 's' : '') + ' found';
    }
  }

  // Search debounced
  if (searchInput) {
    searchInput.addEventListener('input', debounce(filterGems, 300));
  }

  // Category checkboxes
  categoryCheckboxes.forEach(function(cb) {
    cb.addEventListener('change', filterGems);
  });

  // Region select
  if (regionSelect) {
    regionSelect.addEventListener('change', filterGems);
  }

  // Sort
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      // Sort would reorder cards here
      filterGems();
    });
  }

  // Offbeat toggle
  if (offbeatToggle) {
    offbeatToggle.addEventListener('change', filterGems);
  }

  // Load more
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
      this.textContent = 'Loading...';
      setTimeout(function() {
        loadMoreBtn.textContent = 'No more gems';
        loadMoreBtn.disabled = true;
        loadMoreBtn.style.opacity = '0.5';
        loadMoreBtn.style.cursor = 'not-allowed';
      }, 600);
    });
  }

})();
