/* REPEATER-MAP 2026-12-08: draws the repeater coverage map for every .rmap block on a page.
   Data comes from assets/data/repeater-map.json (built from the same channel lists as the radio files). */
(function () {
  'use strict';
  var CITIES = [
    ['Antwerp', 51.2194, 4.4025], ['Ghent', 51.0543, 3.7174], ['Bruges', 51.2093, 3.2247], ['Ostend', 51.2300, 2.9200],
    ['Kortrijk', 50.8280, 3.2649], ['Ypres', 50.8510, 2.8850], ['Brussels', 50.8467, 4.3525], ['Leuven', 50.8798, 4.7005],
    ['Mechelen', 51.0259, 4.4776], ['Hasselt', 50.9307, 5.3378], ['Genk', 50.9650, 5.5000], ['Turnhout', 51.3227, 4.9447],
    ['Sint-Niklaas', 51.1650, 4.1437], ['Aalst', 50.9378, 4.0403], ['Namur', 50.4674, 4.8720], ['Li\u00e8ge', 50.6326, 5.5797],
    ['Charleroi', 50.4108, 4.4446], ['Mons', 50.4542, 3.9567], ['Tournai', 50.6056, 3.3880], ['Wavre', 50.7172, 4.6114],
    ['Dinant', 50.2600, 4.9120], ['Marche-en-Famenne', 50.2268, 5.3442], ['Bastogne', 50.0000, 5.7150], ['Arlon', 49.6833, 5.8167],
    ['Malmedy', 50.4260, 6.0270], ['Eupen', 50.6280, 6.0360]
  ];
  var DATA = null;

  function colour(it) {
    if (it.mode === 'DMR') return '#7048e8';
    return it.mhz < 300 ? '#e8590c' : '#1c7ed6';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function fmt(it) {
    var s = esc(it.label) + ': ' + it.mhz.toFixed(4).replace(/0+$/, '').replace(/\.$/, '') + ' MHz';
    if (it.tone) s += ', tone ' + esc(it.tone);
    if (it.mode !== 'FM') s += ', ' + esc(it.mode);
    s += ', about ' + Math.round(it.r) + ' km';
    return s;
  }

  function init(box) {
    var dev = DATA.devices[box.getAttribute('data-device')];
    if (!dev) { box.querySelector('.rmap-here').textContent = 'Map data not found.'; return; }
    var sel = box.querySelector('.rmap-select');
    box.querySelector('.rmap-kind').textContent = dev.kind === 'mobile' ? 'mobile radio in the car' : 'handheld with its standard antenna';
    dev.groups.forEach(function (g, i) {
      var o = document.createElement('option'); o.value = i; o.textContent = g.name; sel.appendChild(o);
    });

    var map = L.map(box.querySelector('.rmap-canvas'), { scrollWheelZoom: false, zoomSnap: 0.25 });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 13, minZoom: 6, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    map.fitBounds([[49.5, 2.55], [51.5, 6.4]]);
    map.on('focus', function () { map.scrollWheelZoom.enable(); });
    map.on('blur', function () { map.scrollWheelZoom.disable(); });

    CITIES.forEach(function (c) {
      L.circleMarker([c[1], c[2]], { radius: 3, color: '#222', weight: 1, fillColor: '#fff', fillOpacity: 1, interactive: false })
        .bindTooltip(c[0], { permanent: true, direction: 'right', className: 'rmap-city', offset: [4, 0] }).addTo(map);
    });

    // every site used by this device, so inactive ones can be shown in grey
    var allSites = {};
    dev.groups.forEach(function (g) { g.items.forEach(function (it) { allSites[it.site] = true; }); });

    var layer = L.layerGroup().addTo(map);
    var probe = null, probeLayer = L.layerGroup().addTo(map);
    var current = [];

    function draw() {
      layer.clearLayers(); probeLayer.clearLayers();
      var g = dev.groups[+sel.value];
      current = g.items;
      var bySite = {};
      g.items.forEach(function (it) { (bySite[it.site] = bySite[it.site] || []).push(it); });
      Object.keys(allSites).forEach(function (k) {
        if (bySite[k]) return;
        var s = DATA.sites[k];
        L.circleMarker([s.lat, s.lon], { radius: 3, color: '#868e96', weight: 1, fillColor: '#adb5bd', fillOpacity: 0.8 })
          .bindTooltip(k + ' (' + esc(s.town) + '): not in this selection').addTo(layer);
      });
      // circles first (largest first), markers on top
      g.items.slice().sort(function (a, b) { return b.r - a.r; }).forEach(function (it) {
        var s = DATA.sites[it.site], c = colour(it);
        L.circle([s.lat, s.lon], { radius: it.r * 1000, color: c, weight: 1, opacity: 0.6, fillColor: c, fillOpacity: 0.05,
          dashArray: it.mode === 'DMR' ? '4 4' : null, interactive: false }).addTo(layer);
      });
      Object.keys(bySite).forEach(function (k) {
        var s = DATA.sites[k], items = bySite[k];
        var name = items.some(function (i) { return i.svx; }) ? '*' + k.replace(/\d$/, '') : k.replace(/(ON0BEL)\d/, '$1');
        var html = '<div class="rmap-pop"><b>' + esc(name) + ', ' + esc(s.town) + '</b>Site ' + s.alt + ' m, antenna ' + s.ant + ' m' +
          (s.src === 'est' ? ' (estimated)' : '') + '<ul>' + items.map(function (i) { return '<li>' + fmt(i) + '</li>'; }).join('') + '</ul></div>';
        L.circleMarker([s.lat, s.lon], { radius: 6, color: '#fff', weight: 2, fillColor: colour(items[0]), fillOpacity: 1 })
          .bindPopup(html).bindTooltip(esc(name), { permanent: true, direction: 'top', className: 'rmap-tag', offset: [0, -6] })
          .addTo(layer);
      });
      if (probe) check(probe, false);
    }

    function dist(a, b) { return map.distance(a, b) / 1000; }
    function check(latlng, pan) {
      probe = latlng; probeLayer.clearLayers();
      L.circleMarker(latlng, { radius: 7, color: '#000', weight: 2, fillColor: '#ffd43b', fillOpacity: 1 }).addTo(probeLayer);
      var hits = [];
      current.forEach(function (it) {
        var s = DATA.sites[it.site], d = dist(latlng, [s.lat, s.lon]);
        if (d > it.r) return;
        var h = hits.filter(function (x) { return x.label === it.label; })[0];
        if (h) h.d = Math.min(h.d, d); else hits.push({ label: it.label, d: d, svx: it.svx });
      });
      hits.sort(function (a, b) { return a.d - b.d; });
      var out = box.querySelector('.rmap-here');
      out.textContent = hits.length
        ? 'From this spot, likely within reach (' + hits.length + '): ' + hits.map(function (h) { return h.label + ' (' + Math.round(h.d) + ' km)'; }).join(', ') + '.'
        : 'From this spot no repeater of this selection is within its estimated circle. Try another zone or bank.';
      if (pan) map.setView(latlng, Math.max(map.getZoom(), 9));
    }
    map.on('click', function (e) { check(e.latlng, false); });
    box.querySelector('.rmap-locate').addEventListener('click', function () {
      if (!navigator.geolocation) { box.querySelector('.rmap-here').textContent = 'Your browser does not share a location.'; return; }
      navigator.geolocation.getCurrentPosition(function (p) { check(L.latLng(p.coords.latitude, p.coords.longitude), true); },
        function () { box.querySelector('.rmap-here').textContent = 'Location not available. Click on the map instead.'; },
        { enableHighAccuracy: false, timeout: 10000 });
    });
    function zoomClass() { box.classList.toggle('rmap-zlow', map.getZoom() < 8.5); }
    map.on('zoomend', zoomClass); zoomClass();
    sel.addEventListener('change', draw);
    draw();
  }

  function start() {
    var boxes = document.querySelectorAll('.rmap');
    if (!boxes.length || !window.L) return;
    fetch(boxes[0].getAttribute('data-src')).then(function (r) { return r.json(); }).then(function (d) {
      DATA = d; Array.prototype.forEach.call(boxes, init);
    }).catch(function () {
      Array.prototype.forEach.call(boxes, function (b) { b.querySelector('.rmap-here').textContent = 'The map could not be loaded.'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
