/**
 * Roamerati - Route Map JavaScript
 * Interactive route demo with SVG visualization
 */

(function() {
  'use strict';

  // ===== Pre-defined route data =====
  var routeData = {
    'mysuru-coorg': {
      path: 'M 50 420 C 100 380, 120 300, 160 260 C 200 220, 220 200, 260 180 C 300 160, 340 140, 380 120 C 420 100, 460 80, 500 60',
      origin: 'Mysuru',
      destination: 'Coorg',
      distance: '120 km',
      duration: '3 hrs',
      gems: [
        { name: 'Dubare Elephant Camp', category: 'Wildlife', distance: '2 km detour', position: 0.2, icon: 'wildlife' },
        { name: 'Nisargadhama Forest', category: 'Nature', distance: '0.5 km off NH', position: 0.4, icon: 'nature' },
        { name: 'Madikeri Fort View', category: 'Heritage', distance: 'On route', position: 0.65, icon: 'heritage' },
        { name: "Raja's Seat Sunrise", category: 'Viewpoint', distance: '1 km detour', position: 0.8, icon: 'viewpoint' },
        { name: 'Abbey Falls Trail', category: 'Waterfall', distance: '3 km detour', position: 0.9, icon: 'waterfall' }
      ]
    },
    'bangalore-hampi': {
      path: 'M 50 420 C 90 400, 140 380, 180 340 C 220 300, 240 280, 280 240 C 320 200, 360 180, 400 140 C 440 100, 460 80, 500 60',
      origin: 'Bangalore',
      destination: 'Hampi',
      distance: '340 km',
      duration: '6 hrs',
      gems: [
        { name: 'Chitradurga Fort', category: 'Heritage', distance: 'On route', position: 0.3, icon: 'heritage' },
        { name: 'Tungabhadra Dam', category: 'Viewpoint', distance: '5 km detour', position: 0.7, icon: 'viewpoint' },
        { name: 'Virupaksha Temple', category: 'Heritage', distance: 'In Hampi', position: 0.95, icon: 'heritage' },
        { name: 'Matanga Hill Trek', category: 'Adventure', distance: '2 km detour', position: 0.85, icon: 'adventure' }
      ]
    },
    'mumbai-lonavala': {
      path: 'M 50 420 C 80 400, 120 380, 160 360 C 200 340, 240 320, 280 280 C 320 240, 360 200, 400 160 C 440 120, 460 100, 500 60',
      origin: 'Mumbai',
      destination: 'Lonavala',
      distance: '85 km',
      duration: '2 hrs',
      gems: [
        { name: 'Khandala Viewpoint', category: 'Viewpoint', distance: 'On route', position: 0.8, icon: 'viewpoint' },
        { name: 'Tiger Point', category: 'Nature', distance: '3 km detour', position: 0.85, icon: 'nature' },
        { name: 'Karla Caves', category: 'Heritage', distance: '4 km detour', position: 0.6, icon: 'heritage' },
        { name: 'Bhushi Dam', category: 'Waterfall', distance: 'In Lonavala', position: 0.95, icon: 'waterfall' }
      ]
    },
    'pune-mahabaleshwar': {
      path: 'M 50 420 C 100 400, 140 360, 180 320 C 220 280, 260 260, 300 220 C 340 180, 380 140, 420 100 C 460 80, 480 70, 500 60',
      origin: 'Pune',
      destination: 'Mahabaleshwar',
      distance: '120 km',
      duration: '3 hrs',
      gems: [
        { name: 'Wai Ghats', category: 'Viewpoint', distance: 'On route', position: 0.4, icon: 'viewpoint' },
        { name: 'Mapro Garden', category: 'Nature', distance: 'In Mahabaleshwar', position: 0.9, icon: 'nature' },
        { name: 'Lingmala Falls', category: 'Waterfall', distance: '2 km detour', position: 0.85, icon: 'waterfall' },
        { name: 'Pratapgad Fort', category: 'Heritage', distance: '8 km detour', position: 0.7, icon: 'heritage' }
      ]
    },
    'mangalore-coorg': {
      path: 'M 50 420 C 80 380, 120 340, 160 300 C 200 260, 240 240, 280 200 C 320 160, 360 140, 400 100 C 440 80, 460 70, 500 60',
      origin: 'Mangalore',
      destination: 'Coorg',
      distance: '140 km',
      duration: '3.5 hrs',
      gems: [
        { name: 'Mullayanagiri View', category: 'Viewpoint', distance: '5 km detour', position: 0.5, icon: 'viewpoint' },
        { name: 'Baba Budangiri', category: 'Heritage', distance: '6 km detour', position: 0.6, icon: 'heritage' },
        { name: 'Hebbe Falls', category: 'Waterfall', distance: '10 km detour', position: 0.75, icon: 'waterfall' },
        { name: 'Coffee Plantation Tour', category: 'Cultural', distance: 'In Coorg', position: 0.9, icon: 'cultural' }
      ]
    }
  };

  // ===== SVG category icons for map pins =====
  var pinIcons = {
    waterfall: '<circle cx="12" cy="12" r="10" fill="#2D6A4F"/><path d="M12 6v8M9 10l3-4 3 4M10 16h4" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    viewpoint: '<circle cx="12" cy="12" r="10" fill="#2D6A4F"/><circle cx="12" cy="10" r="3" fill="#fff"/><path d="M6 16l6-8 6 8" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    heritage: '<circle cx="12" cy="12" r="10" fill="#2D6A4F"/><path d="M8 16V10l4-4 4 4v6M8 12h8" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    nature: '<circle cx="12" cy="12" r="10" fill="#2D6A4F"/><path d="M12 6c-3 3-3 7 0 10M12 6c3 3 3 7 0 10M9 14h6" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    wildlife: '<circle cx="12" cy="12" r="10" fill="#2D6A4F"/><circle cx="10" cy="10" r="1.5" fill="#fff"/><circle cx="14" cy="10" r="1.5" fill="#fff"/><path d="M9 13c1 1.5 3 1.5 4 0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    adventure: '<circle cx="12" cy="12" r="10" fill="#2D6A4F"/><path d="M12 6l3 6-3 6-3-6z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    cultural: '<circle cx="12" cy="12" r="10" fill="#2D6A4F"/><path d="M8 10c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5M8 10v6M16 10v6M8 13h8" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>'
  };

  // ===== Get SVG point at position along path =====
  function getPointAtPosition(pathElement, t) {
    var len = pathElement.getTotalLength();
    return pathElement.getPointAtLength(len * t);
  }

  // ===== Draw route on SVG =====
  function drawRoute(routeKey, svgContainer) {
    var data = routeData[routeKey];
    if (!data || !svgContainer) return;

    // Clear existing
    svgContainer.innerHTML = '';

    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 550 480');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.style.width = '100%';
    svg.style.height = '100%';

    // Background hills (abstract)
    var hills = document.createElementNS(svgNS, 'path');
    hills.setAttribute('d', 'M 0 350 Q 80 300, 150 340 Q 220 380, 300 330 Q 380 280, 450 320 Q 500 350, 550 300 L 550 480 L 0 480 Z');
    hills.setAttribute('fill', '#F7F7F5');
    svg.appendChild(hills);

    var hills2 = document.createElementNS(svgNS, 'path');
    hills2.setAttribute('d', 'M 0 400 Q 100 360, 200 390 Q 300 420, 400 380 Q 480 350, 550 370 L 550 480 L 0 480 Z');
    hills2.setAttribute('fill', '#EEF5F0');
    svg.appendChild(hills2);

    // Route path
    var path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', data.path);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#D8F3DC');
    path.setAttribute('stroke-width', '6');
    path.setAttribute('stroke-linecap', 'round');
    svg.appendChild(path);

    // Animated route line
    var animPath = document.createElementNS(svgNS, 'path');
    animPath.setAttribute('d', data.path);
    animPath.setAttribute('fill', 'none');
    animPath.setAttribute('stroke', '#2D6A4F');
    animPath.setAttribute('stroke-width', '4');
    animPath.setAttribute('stroke-linecap', 'round');
    animPath.classList.add('route-line');
    svg.appendChild(animPath);

    // Origin dot
    var originPt = getPointAtPosition({getTotalLength: function(){return 1;}, getPointAtLength: function(){return {x:50,y:420};}}, 0);
    var originDot = document.createElementNS(svgNS, 'circle');
    originDot.setAttribute('cx', '50');
    originDot.setAttribute('cy', '420');
    originDot.setAttribute('r', '8');
    originDot.setAttribute('fill', '#2D6A4F');
    svg.appendChild(originDot);

    var originLabel = document.createElementNS(svgNS, 'text');
    originLabel.setAttribute('x', '50');
    originLabel.setAttribute('y', '450');
    originLabel.setAttribute('text-anchor', 'middle');
    originLabel.setAttribute('font-family', 'DM Sans, sans-serif');
    originLabel.setAttribute('font-size', '12');
    originLabel.setAttribute('font-weight', '600');
    originLabel.setAttribute('fill', '#2C2C2C');
    originLabel.textContent = data.origin;
    svg.appendChild(originLabel);

    // Destination dot
    var destDot = document.createElementNS(svgNS, 'circle');
    destDot.setAttribute('cx', '500');
    destDot.setAttribute('cy', '60');
    destDot.setAttribute('r', '8');
    destDot.setAttribute('fill', '#2D6A4F');
    svg.appendChild(destDot);

    var destLabel = document.createElementNS(svgNS, 'text');
    destLabel.setAttribute('x', '500');
    destLabel.setAttribute('y', '85');
    destLabel.setAttribute('text-anchor', 'middle');
    destLabel.setAttribute('font-family', 'DM Sans, sans-serif');
    destLabel.setAttribute('font-size', '12');
    destLabel.setAttribute('font-weight', '600');
    destLabel.setAttribute('fill', '#2C2C2C');
    destLabel.textContent = data.destination;
    svg.appendChild(destLabel);

    svgContainer.appendChild(svg);

    // Animate the route line
    var length = animPath.getTotalLength();
    animPath.style.setProperty('--path-length', length);
    animPath.style.strokeDasharray = length;
    animPath.style.strokeDashoffset = length;
    animPath.getBoundingClientRect();
    animPath.classList.add('animate');

    // Place gem pins after route draws
    setTimeout(function() {
      data.gems.forEach(function(gem, i) {
        setTimeout(function() {
          var pt = getPointAtPosition(animPath, gem.position);

          var g = document.createElementNS(svgNS, 'g');
          g.classList.add('gem-pin');
          g.style.opacity = '0';
          g.style.transform = 'scale(0)';
          g.style.transformOrigin = pt.x + 'px ' + pt.y + 'px';
          g.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';

          // Pin circle
          var pinCircle = document.createElementNS(svgNS, 'circle');
          pinCircle.setAttribute('cx', pt.x);
          pinCircle.setAttribute('cy', pt.y);
          pinCircle.setAttribute('r', '14');
          pinCircle.setAttribute('fill', '#2D6A4F');
          pinCircle.setAttribute('stroke', '#fff');
          pinCircle.setAttribute('stroke-width', '3');
          g.appendChild(pinCircle);

          // Pin icon
          var pinIcon = document.createElementNS(svgNS, 'text');
          pinIcon.setAttribute('x', pt.x);
          pinIcon.setAttribute('y', pt.y + 4);
          pinIcon.setAttribute('text-anchor', 'middle');
          pinIcon.setAttribute('font-size', '10');
          pinIcon.setAttribute('fill', '#fff');
          pinIcon.setAttribute('font-weight', '700');
          pinIcon.textContent = (i + 1).toString();
          g.appendChild(pinIcon);

          // Tooltip
          var tooltip = document.createElementNS(svgNS, 'g');
          tooltip.setAttribute('transform', 'translate(' + (pt.x + 18) + ', ' + (pt.y - 25) + ')');

          var tooltipBg = document.createElementNS(svgNS, 'rect');
          tooltipBg.setAttribute('x', '0');
          tooltipBg.setAttribute('y', '0');
          tooltipBg.setAttribute('width', (gem.name.length * 7 + 20).toString());
          tooltipBg.setAttribute('height', '28');
          tooltipBg.setAttribute('rx', '6');
          tooltipBg.setAttribute('fill', '#fff');
          tooltipBg.setAttribute('stroke', '#E8E8E8');
          tooltipBg.setAttribute('stroke-width', '1');
          tooltip.appendChild(tooltipBg);

          var tooltipText = document.createElementNS(svgNS, 'text');
          tooltipText.setAttribute('x', '10');
          tooltipText.setAttribute('y', '18');
          tooltipText.setAttribute('font-family', 'DM Sans, sans-serif');
          tooltipText.setAttribute('font-size', '11');
          tooltipText.setAttribute('font-weight', '600');
          tooltipText.setAttribute('fill', '#2C2C2C');
          tooltipText.textContent = gem.name;
          tooltip.appendChild(tooltipText);

          g.appendChild(tooltip);
          svg.appendChild(g);

          // Trigger animation
          setTimeout(function() {
            g.style.opacity = '1';
            g.style.transform = 'scale(1)';
          }, 50);
        }, i * 200);
      });
    }, 1500);

    return data;
  }

  // ===== Populate gem cards below the map =====
  function populateGemCards(routeKey, container) {
    var data = routeData[routeKey];
    if (!data || !container) return;

    container.innerHTML = '';

    data.gems.forEach(function(gem, i) {
      var card = document.createElement('div');
      card.className = 'demo-gem-card';
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      card.style.transition = 'opacity 0.4s ease ' + (i * 0.1) + 's, transform 0.4s ease ' + (i * 0.1) + 's';

      card.innerHTML =
        '<div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">' +
          '<span class="tag tag--green">' + gem.category + '</span>' +
          '<span style="font-size:12px;color:#999;">' + gem.distance + '</span>' +
        '</div>' +
        '<h4 style="font-size:15px;font-weight:700;margin-bottom:4px;">' + gem.name + '</h4>';

      container.appendChild(card);

      // Trigger animation
      setTimeout(function() {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    });
  }

  // ===== Update route summary panel =====
  function updateRouteSummary(routeKey, container) {
    var data = routeData[routeKey];
    if (!data || !container) return;

    var gemsExtraHours = Math.ceil(data.gems.length * 0.75);

    container.innerHTML =
      '<div class="route-summary__header">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>' +
        '<h3>' + data.origin + ' \u2192 ' + data.destination + '</h3>' +
      '</div>' +
      '<div class="route-summary__stats">' +
        '<div class="route-summary__stat">' +
          '<span class="route-summary__stat-value">' + data.distance + '</span>' +
          '<span class="route-summary__stat-label">Distance</span>' +
        '</div>' +
        '<div class="route-summary__stat">' +
          '<span class="route-summary__stat-value">' + data.duration + '</span>' +
          '<span class="route-summary__stat-label">Drive Time</span>' +
        '</div>' +
      '</div>' +
      '<div class="route-summary__gems-found">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01z"/></svg>' +
        data.gems.length + ' hidden gems along this route' +
      '</div>' +
      '<div style="font-size:14px;color:#666;margin-bottom:16px;">' +
        '<strong>With all gems:</strong> ~' + gemsExtraHours + ' extra hours' +
      '</div>';
  }

  // ===== Match user input to route =====
  function matchRoute(from, to) {
    var fromNorm = from.toLowerCase().trim();
    var toNorm = to.toLowerCase().trim();

    for (var key in routeData) {
      var r = routeData[key];
      var rFrom = r.origin.toLowerCase();
      var rTo = r.destination.toLowerCase();

      if ((fromNorm.indexOf(rFrom) !== -1 || rFrom.indexOf(fromNorm) !== -1) &&
          (toNorm.indexOf(rTo) !== -1 || rTo.indexOf(toNorm) !== -1)) {
        return key;
      }
    }

    // Default fallback
    return 'mysuru-coorg';
  }

  // ===== Public API =====
  window.RouteMap = {
    data: routeData,
    drawRoute: drawRoute,
    populateGemCards: populateGemCards,
    updateRouteSummary: updateRouteSummary,
    matchRoute: matchRoute
  };

})();
