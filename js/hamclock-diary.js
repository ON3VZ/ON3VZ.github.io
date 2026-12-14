/* HAMCLOCK-DIARY 2026-12-14: HamClock Diary tracker.
   Reads the newest ADIF file of the logbook (assets/data/manifest.json) and, per diary entry,
   shows the QSOs made with 25 W or less inside the entry's window: totals per band and the farthest
   contact only. No callsigns with times are shown (QSL fraud rule).
   Remove together with the files listed in _data/hamclock_diary.yml. */
(function () {
  'use strict';

  var DIR = '/assets/data/';
  var BANDS = ['160m', '80m', '60m', '40m', '30m', '20m', '17m', '15m', '12m', '10m', '6m', '2m'];
  var MAX_PWR = 25;

  var T = {
    en: {
      band: 'Band', hcD: 'HamClock max km', hcC: 'HamClock spots', mine: 'My QSOs (25 W)', far: 'My farthest',
      win: 'Window', to: 'to', none: 'No QSOs in my log in this window. That does not mean the bands were closed, I may simply not have been on the air.',
      notyet: 'My logbook upload does not cover this window yet. This block fills in by itself after the next upload.',
      err: 'The logbook could not be loaded right now.', loading: 'Loading the logbook...',
      sumQ: 'QSOs', sumB: 'bands', sumMax: 'max', sumNone: 'no QSOs', sumNot: 'not uploaded yet',
      aOpen: 'HamClock saw it open', aMine: 'I made a 25 W QSO', aFar: 'Farthest 25 W QSO', aEntries: 'entries',
      aEmpty: 'No entries with a logbook upload yet.', aNote: 'Counted over entries whose window is covered by my logbook upload.'
    },
    nl: {
      band: 'Band', hcD: 'HamClock max km', hcC: 'HamClock spots', mine: 'Mijn QSO\'s (25 W)', far: 'Mijn verste',
      win: 'Venster', to: 'tot', none: 'Geen QSO\'s in mijn logboek in dit venster. Dat betekent niet dat de banden dicht waren, misschien zat ik gewoon niet in de lucht.',
      notyet: 'Mijn logboekupload dekt dit venster nog niet. Dit blok vult zichzelf aan na de volgende upload.',
      err: 'Het logboek kon nu niet geladen worden.', loading: 'Logboek wordt geladen...',
      sumQ: 'QSO\'s', sumB: 'banden', sumMax: 'max', sumNone: 'geen QSO\'s', sumNot: 'nog niet geüpload',
      aOpen: 'HamClock zag de band open', aMine: 'Ik maakte een QSO met 25 W', aFar: 'Verste QSO met 25 W', aEntries: 'entries',
      aEmpty: 'Nog geen entries met een logboekupload.', aNote: 'Geteld over de entries waarvan het venster door mijn logboekupload gedekt wordt.'
    }
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtKm(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  var MON = { en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], nl: ['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'] };
  function fmtWin(s, lang) { return (+s.slice(6, 8)) + ' ' + (MON[lang] || MON.en)[+s.slice(4, 6) - 1] + ' ' + s.slice(8, 10) + ':' + s.slice(10, 12); }

  function parseAdif(raw) {
    var eoh = raw.toUpperCase().indexOf('<EOH>');
    var body = eoh >= 0 ? raw.slice(eoh + 5) : raw;
    var out = [];
    body.split(/<EOR>/i).forEach(function (rec) {
      var f = {}, re = /<(\w+):(\d+)(?::\w+)?>/gi, m;
      while ((m = re.exec(rec)) !== null) f[m[1].toUpperCase()] = rec.substr(m.index + m[0].length, parseInt(m[2], 10)).trim();
      if (!f.CALL || !f.QSO_DATE) return;
      var pwr = parseFloat(f.TX_PWR);
      out.push({
        key: [f.CALL.toUpperCase(), f.QSO_DATE, (f.TIME_ON || '0000').slice(0, 4), (f.BAND || '').toLowerCase()].join('|'),
        dt: f.QSO_DATE + (f.TIME_ON || '0000').slice(0, 4),
        band: (f.BAND || '').toLowerCase().trim(),
        km: parseFloat(f.DISTANCE) || 0,
        country: f.COUNTRY || '',
        pwr: isNaN(pwr) ? null : pwr
      });
    });
    return out;
  }

  function dedup(list) {
    var seen = {}, out = [];
    list.forEach(function (q) { if (!seen[q.key]) { seen[q.key] = 1; out.push(q); } });
    return out;
  }

  function bandStats(qsos) {
    var s = {};
    qsos.forEach(function (q) {
      var b = s[q.band] || (s[q.band] = { n: 0, km: 0, country: '' });
      b.n++;
      if (q.km > b.km) { b.km = q.km; b.country = q.country; }
    });
    return s;
  }

  function run(lang, log) {
    var t = T[lang] || T.en;
    var all = log.filter(function (q) { return q.pwr === null || q.pwr <= MAX_PWR; });
    var lastDt = log.reduce(function (m, q) { return q.dt > m ? q.dt : m; }, '');
    var analysis = {}, covered = 0;
    BANDS.forEach(function (b) { analysis[b] = { open: 0, mine: 0, km: 0, country: '' }; });

    function inWin(from, to) { return all.filter(function (q) { return q.dt >= from && q.dt <= to; }); }

    document.querySelectorAll('.hcd-logsum').forEach(function (el) {
      var from = el.getAttribute('data-from'), to = el.getAttribute('data-to');
      var q = inWin(from, to);
      if (!q.length && lastDt < from) { el.textContent = t.sumNot; return; }
      if (!q.length) { el.textContent = t.sumNone; return; }
      var st = bandStats(q), max = 0;
      Object.keys(st).forEach(function (b) { if (st[b].km > max) max = st[b].km; });
      el.textContent = q.length + ' ' + t.sumQ + ', ' + Object.keys(st).length + ' ' + t.sumB + ', ' + t.sumMax + ' ' + fmtKm(max) + ' km';
    });

    document.querySelectorAll('.hcd-log').forEach(function (el) {
      var from = el.getAttribute('data-from'), to = el.getAttribute('data-to');
      var mode = el.getAttribute('data-mode');
      var spots = {};
      try { spots = JSON.parse(el.getAttribute('data-spots')); } catch (e) {}
      var head = '<p>' + t.win + ': ' + fmtWin(from, lang) + ' ' + t.to + ' ' + fmtWin(to, lang) + ' UTC</p>';
      var q = inWin(from, to);
      if (!q.length && lastDt < from) { el.innerHTML = head + '<p>' + t.notyet + '</p>'; return; }
      covered++;
      var st = bandStats(q);
      BANDS.forEach(function (b) {
        var a = analysis[b];
        if ((spots[b] || 0) > 0) a.open++;
        if (st[b]) { a.mine++; if (st[b].km > a.km) { a.km = st[b].km; a.country = st[b].country; } }
      });
      if (!q.length) { el.innerHTML = head + '<p>' + t.none + '</p>'; return; }
      var rows = '';
      BANDS.forEach(function (b) {
        var hc = spots[b] || 0, m = st[b];
        if (!hc && !m) return;
        rows += '<tr><td>' + b + '</td><td class="num">' + (mode === 'counts' ? hc : fmtKm(hc)) + '</td><td class="num">' + (m ? m.n : 0) + '</td><td>' +
          (m ? fmtKm(m.km) + ' km' + (m.country ? ', ' + esc(m.country) : '') : '') + '</td></tr>';
      });
      el.innerHTML = head + '<div class="hcd-scroll"><table class="hcd-table"><thead><tr><th>' + t.band + '</th><th class="num">' +
        (mode === 'counts' ? t.hcC : t.hcD) + '</th><th class="num">' + t.mine + '</th><th>' + t.far + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    });

    var tbl = document.getElementById('hcdAnalysis');
    if (!tbl) return;
    if (!covered) { tbl.innerHTML = '<tbody><tr><td>' + t.aEmpty + '</td></tr></tbody>'; return; }
    var h = '<thead><tr><th>' + t.band + '</th><th class="num">' + t.aOpen + '</th><th class="num">' + t.aMine + '</th><th>' + t.aFar + '</th></tr></thead><tbody>';
    BANDS.forEach(function (b) {
      var a = analysis[b];
      if (!a.open && !a.mine) return;
      h += '<tr><td>' + b + '</td><td class="num">' + a.open + ' / ' + covered + '</td><td class="num">' + a.mine + ' / ' + covered + '</td><td>' +
        (a.km ? fmtKm(a.km) + ' km' + (a.country ? ', ' + esc(a.country) : '') : '') + '</td></tr>';
    });
    tbl.innerHTML = h + '</tbody>';
    var note = document.createElement('p');
    note.className = 'hcd-note';
    note.textContent = t.aNote;
    tbl.parentNode.parentNode.appendChild(note);
  }

  function fail(lang) {
    var t = T[lang] || T.en;
    document.querySelectorAll('.hcd-log').forEach(function (el) { el.textContent = t.err; });
    document.querySelectorAll('.hcd-logsum').forEach(function (el) { el.textContent = ''; });
    var tbl = document.getElementById('hcdAnalysis');
    if (tbl) tbl.innerHTML = '<tbody><tr><td>' + t.err + '</td></tr></tbody>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.querySelector('.hcd-page');
    if (!page) return;
    var lang = page.getAttribute('data-lang') || 'en';
    var ts = '?t=' + Date.now();
    fetch(DIR + 'manifest.json' + ts)
      .then(function (r) { return r.ok ? r.json() : { files: ['archive.adi'] }; })
      .then(function (m) {
        // every upload is a full export of the logbook, so the newest file is enough
        var files = (m.files || ['archive.adi']).slice();
        var newest = files.filter(function (f) { return f !== 'archive.adi'; }).sort().pop() || 'archive.adi';
        return fetch(DIR + newest + ts).then(function (r) { if (!r.ok) throw new Error('adif'); return r.text(); });
      })
      .then(function (txt) { run(lang, dedup(parseAdif(txt))); })
      .catch(function () { fail(lang); });
  });
})();
