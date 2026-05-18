/**
 * Roamerati - Guides Page JavaScript
 */

(function() {
  'use strict';

  var guideSearch = document.getElementById('guide-search');
  var guideCards = document.querySelectorAll('.guide-card[data-name]');

  if (guideSearch) {
    guideSearch.addEventListener('input', function() {
      var term = this.value.toLowerCase().trim();

      guideCards.forEach(function(card) {
        var name = card.getAttribute('data-name') || '';
        var region = card.getAttribute('data-region') || '';

        if (!term || name.toLowerCase().indexOf(term) !== -1 || region.toLowerCase().indexOf(term) !== -1) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // Book Now button interaction
  document.querySelectorAll('.guide-card .btn--primary').forEach(function(btn) {
    btn.addEventListener('click', function() {
      alert('Booking feature coming soon! Sign up to be notified when booking goes live.');
    });
  });

})();
