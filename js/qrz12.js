/* The 12 Days of QRZ tracker, added 2026-12-02.
   Reads the same ADIF files as the logbook (assets/data/manifest.json).
   Remove together with tracker-qrz12.html and css/qrz12.css. */
(function () {
  'use strict';

  var CFG = {
    dir: '/assets/data/',
    start: '20261201',
    end: '20270228',
    goal: 12,
    bands: ['80m', '40m', '30m', '20m', '15m', '10m'],
    modes: ['CW', 'SSB', 'FT8', 'FT4'],
    na: { '30m|SSB': true }
  };

  var all = [];          // QSOs inside the window
  var modalList = [];
  var modalView = 'day';

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ── ADIF ── */
  function parseAdif(raw) {
    var eoh = raw.toUpperCase().indexOf('<EOH>');
    var body = eoh >= 0 ? raw.slice(eoh + 5) : raw;
    var out = [];
    body.split(/<EOR>/i).forEach(function (rec) {
      var f = {}, re = /<(\w+):(\d+)(?::\w+)?>/gi, m;
      while ((m = re.exec(rec)) !== null) {
        f[m[1].toUpperCase()] = rec.substr(m.index + m[0].length, parseInt(m[2], 10)).trim();
      }
      if (!f.CALL || !f.QSO_DATE) return;
      out.push({
        call: f.CALL.toUpperCase(),
        date: f.QSO_DATE,
        time: (f.TIME_ON || '0000').slice(0, 4),
        band: normBand(f.BAND, f.FREQ),
        mode: normMode(f.MODE, f.SUBMODE),
        country: f.COUNTRY || '',
        dxcc: f.DXCC || '',
        conf: (f.APP_QRZLOG_STATUS || '').toUpperCase() === 'C'
      });
    });
    return out;
  }

  function normBand(b, freq) {
    if (b) return b.toLowerCase().trim();
    var mhz = parseFloat(freq);
    if (isNaN(mhz)) return '';
    var t = [[3.5, 4, '80m'], [7, 7.3, '40m'], [10.1, 10.15, '30m'], [14, 14.35, '20m'], [21, 21.45, '15m'], [28, 29.7, '10m']];
    for (var i = 0; i < t.length; i++) if (mhz >= t[i][0] && mhz <= t[i][1]) return t[i][2];
    return '';
  }

  function normMode(mode, sub) {
    var m = (mode || '').toUpperCase(), s = (sub || '').toUpperCase();
    if (m === 'SSB' || m === 'USB' || m === 'LSB' || s === 'USB' || s === 'LSB') return 'SSB';
    if (m === 'FT4' || s === 'FT4') return 'FT4';
    if (m === 'FT8') return 'FT8';
    if (m === 'CW') return 'CW';
    return m || '?';
  }

  /* one record per contact, confirmed if any copy says so */
  function dedup(list) {
    var map = {};
    list.forEach(function (q) {
      var k = [q.call, q.date, q.time.slice(0, 3), q.band, q.mode].join('|');
      var ex = map[k];
      if (!ex) { map[k] = q; return; }
      ex.conf = ex.conf || q.conf;
      if (!ex.country) ex.country = q.country;
      if (!ex.dxcc) ex.dxcc = q.dxcc;
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }

  /* ── HELPERS ── */
  function todayUtc() { return new Date().toISOString().slice(0, 10).replace(/-/g, ''); }
  function toDate(s) { return new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8))); }
  function fmtDate(s) {
    return toDate(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  }
  function days(list, confOnly) {
    var set = {};
    list.forEach(function (q) { if (!confOnly || q.conf) set[q.date] = 1; });
    return Object.keys(set).length;
  }
  function pick(band, mode) {
    return all.filter(function (q) { return (!band || q.band === band) && (!mode || q.mode === mode); });
  }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  /* ── RENDER ── */
  function render() {
    var today = todayUtc();
    var ended = today > CFG.end;
    var cd = days(all, true), wd = days(all, false);
    var conf = all.filter(function (q) { return q.conf; }).length;

    $('q12Days').textContent = cd;
    $('q12Worked').textContent = wd;
    $('q12Qsos').textContent = all.length;
    $('q12Conf').textContent = conf;
    if (ended) {
      $('q12Ended').hidden = false;
      $('q12LeftBox').hidden = true;
    } else {
      var from = today < CFG.start ? CFG.start : today;
      $('q12Left').textContent = Math.round((toDate(CFG.end) - toDate(from)) / 864e5) + 1;
    }
    var st = $('q12Status');
    if (cd >= CFG.goal) { st.textContent = 'Award earned'; st.className = 'q12-score-line is-done'; }
    else if (!all.length) st.textContent = ended ? 'No contacts in the event window' : 'Waiting for the first contact of the winter';
    else st.textContent = (CFG.goal - cd) + ' confirmed ' + (CFG.goal - cd === 1 ? 'day' : 'days') + ' to go' + (wd > cd ? ', ' + plural(wd - cd, 'day') + ' waiting for confirmation' : '');

    // twelve lights
    var strip = '';
    for (var i = 1; i <= CFG.goal; i++) strip += '<span class="q12-light' + (i <= cd ? ' is-on' : '') + '">' + i + '</span>';
    $('q12Strip').innerHTML = strip;

    renderMatrix();
    renderCal(today);
  }

  function cell(band, mode, cls) {
    if (CFG.na[band + '|' + mode]) return '<td class="q12-cell q12-cell--na">n/a</td>';
    var list = pick(band, mode);
    var cd = days(list, true), wd = days(list, false);
    var pct = Math.min(100, cd / CFG.goal * 100);
    var state = cd >= CFG.goal ? 'done' : (wd ? 'busy' : 'todo');
    var nconf = list.filter(function (q) { return q.conf; }).length;
    var sub = list.length ? list.length + ' QSO' + (list.length === 1 ? '' : 's') + ' · ' + nconf + ' ✓' : '&nbsp;';
    var tip = list.length ? plural(list.length, 'QSO') + ', ' + nconf + ' confirmed' + (wd > cd ? ', ' + plural(wd - cd, 'day') + ' waiting for confirmation' : '') : '';
    return '<td class="q12-cell q12-cell--' + state + (cls ? ' ' + cls : '') + '">' +
      '<button type="button" data-band="' + (band || '') + '" data-mode="' + (mode || '') + '"' + (tip ? ' title="' + tip + '"' : '') + (list.length ? '' : ' disabled') + '>' +
      '<span class="q12-num">' + cd + '<small>/' + CFG.goal + '</small></span>' +
      '<span class="q12-bar"><i style="width:' + pct + '%"></i></span>' +
      '<span class="q12-sub">' + sub + '</span></button></td>';
  }

  function renderMatrix() {
    var h = '<thead><tr><th class="q12-corner">Band</th>';
    CFG.modes.forEach(function (m) { h += '<th>' + m + '</th>'; });
    h += '<th class="q12-tot-col">All modes</th></tr></thead><tbody>';
    CFG.bands.forEach(function (b) {
      h += '<tr><th class="q12-rowh">' + b + '</th>';
      CFG.modes.forEach(function (m) { h += cell(b, m); });
      h += cell(b, null, 'q12-tot-col') + '</tr>';
    });
    h += '<tr class="q12-tot-row"><th class="q12-rowh">All bands</th>';
    CFG.modes.forEach(function (m) { h += cell(null, m); });
    h += cell(null, null, 'q12-tot-col q12-grand') + '</tr></tbody>';
    $('q12Table').innerHTML = h;
  }

  function renderCal(today) {
    var byDay = {};
    all.forEach(function (q) { (byDay[q.date] = byDay[q.date] || []).push(q); });
    var d = toDate(CFG.start), end = toDate(CFG.end), html = '', month = '';
    while (d <= end) {
      var s = d.toISOString().slice(0, 10).replace(/-/g, '');
      var mName = d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
      if (mName !== month) {
        if (month) html += '</div></div>';
        month = mName;
        var pad = (d.getUTCDay() + 6) % 7;
        html += '<div class="q12-month"><div class="q12-month-name">' + mName + '</div><div class="q12-days">';
        ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (w) { html += '<span class="q12-wd">' + w + '</span>'; });
        for (var p = 0; p < pad; p++) html += '<span></span>';
      }
      var list = byDay[s] || [];
      var c = list.some(function (q) { return q.conf; });
      var cls = 'q12-day' + (c ? ' is-conf' : list.length ? ' is-open' : '') + (s === today ? ' is-today' : '') + (s > today ? ' is-future' : '');
      html += list.length
        ? '<button type="button" class="' + cls + '" data-date="' + s + '" title="' + plural(list.length, 'QSO') + '">' + d.getUTCDate() + '</button>'
        : '<span class="' + cls + '">' + d.getUTCDate() + '</span>';
      d = new Date(d.getTime() + 864e5);
    }
    $('q12Cal').innerHTML = html + '</div></div>';
  }

  /* ── MODAL ── */
  function openModal(title, list) {
    modalList = list.slice().sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
    $('q12ModalTitle').textContent = title;
    var cd = days(list, true), wd = days(list, false);
    $('q12ModalSub').textContent = plural(list.length, 'QSO') + ', ' + cd + ' confirmed ' + (cd === 1 ? 'day' : 'days') + (wd > cd ? ', ' + (wd - cd) + ' open' : '');
    renderModal();
    $('q12Modal').hidden = false;
    document.body.style.overflow = 'hidden';
    $('q12ModalClose').focus();
  }
  function closeModal() { $('q12Modal').hidden = true; document.body.style.overflow = ''; }

  function row(q, showDate) {
    return '<tr><td class="q12-call">' + esc(q.call) + '</td>' +
      (showDate ? '<td>' + esc(fmtDate(q.date)) + '</td>' : '<td>' + esc(q.country || '?') + '</td>') +
      '<td>' + esc(q.band) + '</td><td>' + esc(q.mode) + '</td>' +
      '<td class="q12-ok">' + (q.conf ? '<span class="is-conf" title="Confirmed">✓</span>' : '<span title="Not confirmed yet">·</span>') + '</td></tr>';
  }

  function renderModal() {
    var groups = {}, order = [];
    modalList.forEach(function (q) {
      var k = modalView === 'day' ? q.date : (q.country || 'Unknown');
      if (!groups[k]) { groups[k] = []; order.push(k); }
      groups[k].push(q);
    });
    if (modalView === 'dxcc') order.sort();
    var h = '';
    order.forEach(function (k) {
      var g = groups[k], c = g.some(function (q) { return q.conf; });
      var head = modalView === 'day' ? fmtDate(k) : k;
      var tag = modalView === 'day' ? (c ? '<span class="q12-gtag is-conf">day confirmed</span>' : '<span class="q12-gtag">waiting</span>') : '<span class="q12-gtag">' + plural(g.length, 'QSO') + '</span>';
      h += '<div class="q12-group"><div class="q12-group-h">' + esc(head) + tag + '</div><table class="q12-log"><tbody>';
      g.forEach(function (q) { h += row(q, modalView === 'dxcc'); });
      h += '</tbody></table></div>';
    });
    $('q12ModalBody').innerHTML = h || '<p class="q12-note">No contacts.</p>';
    $('q12ModalBody').scrollTop = 0;
    Array.prototype.forEach.call($('q12ModalTabs').children, function (b) { b.classList.toggle('is-on', b.getAttribute('data-view') === modalView); });
  }

  function wire() {
    $('q12Table').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-band]');
      if (!b) return;
      var band = b.getAttribute('data-band') || null, mode = b.getAttribute('data-mode') || null;
      var title = (band || 'All bands') + ' · ' + (mode || 'All modes');
      modalView = 'day';
      openModal(title, pick(band, mode));
    });
    $('q12Cal').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-date]');
      if (!b) return;
      var s = b.getAttribute('data-date');
      modalView = 'day';
      openModal(fmtDate(s), all.filter(function (q) { return q.date === s; }));
    });
    $('q12ModalTabs').addEventListener('click', function (e) {
      var v = e.target.getAttribute('data-view');
      if (v) { modalView = v; renderModal(); }
    });
    $('q12ModalClose').addEventListener('click', closeModal);
    $('q12Modal').addEventListener('click', function (e) { if (e.target === this) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('q12Modal').hidden) closeModal(); });
  }

  /* ── LOAD ── */
  function load() {
    var ts = '?t=' + Date.now();
    fetch(CFG.dir + 'manifest.json' + ts)
      .then(function (r) { return r.ok ? r.json() : { files: ['archive.adi'] }; })
      .then(function (m) {
        return Promise.all(m.files.map(function (f) {
          return fetch(CFG.dir + f + ts).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; });
        }));
      })
      .then(function (texts) {
        var list = [];
        texts.forEach(function (t) { list = list.concat(parseAdif(t)); });
        // strict window: nothing dated before the start or after the end ever counts
        all = dedup(list).filter(function (q) { return q.date >= CFG.start && q.date <= CFG.end; });
        render();
      })
      .catch(function () { render(); });
  }

  document.addEventListener('DOMContentLoaded', function () { wire(); render(); load(); });
})();
