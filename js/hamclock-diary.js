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
      me: 'me', noData: 'no data yet', notOn3: 'not for ON3', spots: 'spots', logL: 'Log 25 W', mon: ['January','February','March','April','May','June','July','August','September','October','November','December'], wd: ['Mo','Tu','We','Th','Fr','Sa','Su'], hour: 'UTC hour', qsos: 'QSOs', week: 'Week of', month: 'Month', sfiT: 'SFI (solar flux)', kpT: 'Kp (geomagnetic)', heatNote: 'Darker = more QSOs. Hover a cell for the number.', prev: 'Previous month', next: 'Next month',
      sumQ: 'QSOs', sumB: 'bands', sumMax: 'max', sumNone: 'no QSOs', sumNot: 'not uploaded yet',
      aOpen: 'HamClock saw it open', aMine: 'I made a 25 W QSO', aFar: 'Farthest 25 W QSO', aEntries: 'entries',
      aEmpty: 'No entries with a logbook upload yet.', aNote: 'Counted over entries whose window is covered by my logbook upload.'
    },
    nl: {
      band: 'Band', hcD: 'HamClock max km', hcC: 'HamClock spots', mine: 'Mijn QSO\'s (25 W)', far: 'Mijn verste',
      win: 'Venster', to: 'tot', none: 'Geen QSO\'s in mijn logboek in dit venster. Dat betekent niet dat de banden dicht waren, misschien zat ik gewoon niet in de lucht.',
      notyet: 'Mijn logboekupload dekt dit venster nog niet. Dit blok vult zichzelf aan na de volgende upload.',
      err: 'Het logboek kon nu niet geladen worden.', loading: 'Logboek wordt geladen...',
      me: 'ik', noData: 'nog geen data', notOn3: 'niet voor ON3', spots: 'spots', logL: 'Log 25 W', mon: ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'], wd: ['ma','di','wo','do','vr','za','zo'], hour: 'UTC-uur', qsos: 'QSO\'s', week: 'Week van', month: 'Maand', sfiT: 'SFI (zonneflux)', kpT: 'Kp (magneetveld)', heatNote: 'Donkerder = meer QSO\'s. Ga met de muis op een vakje voor het aantal.', prev: 'Vorige maand', next: 'Volgende maand',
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
      if (!q.length && lastDt < from) { el.textContent = t.logL + ': ' + t.sumNot; return; }
      if (!q.length) { el.textContent = t.logL + ': ' + t.sumNone; return; }
      var st = bandStats(q), max = 0;
      Object.keys(st).forEach(function (b) { if (st[b].km > max) max = st[b].km; });
      el.textContent = t.logL + ': ' + q.length + ' ' + t.sumQ + ', ' + Object.keys(st).length + ' ' + t.sumB + ', ' + t.sumMax + ' ' + fmtKm(max) + ' km';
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

    trends(t, all);
    bandbars(lang, inWin);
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



  /* ── REDESIGN 2026-12-16: gauges, band bars, lightbox ── */
  var ZONES = {
    sfi:  { max: 200, z: [[0, 70, 'bad'], [70, 90, 'warn'], [90, 120, 'ok'], [120, 200, 'good']] },
    ssn:  { max: 200, z: [[0, 25, 'bad'], [25, 50, 'warn'], [50, 100, 'ok'], [100, 200, 'good']] },
    kp:   { max: 9,   z: [[0, 3, 'good'], [3, 4, 'ok'], [4, 5, 'warn'], [5, 9, 'bad']] },
    a:    { max: 60,  z: [[0, 8, 'good'], [8, 16, 'ok'], [16, 30, 'warn'], [30, 60, 'bad']] },
    drap: { max: 30,  z: [[0, 6, 'good'], [6, 10, 'warn'], [10, 30, 'bad']] }
  };
  var ZC = { good: '#2FBF71', ok: '#1E6BA8', warn: '#F0B323', bad: '#D9534F' };
  var NAMES = { sfi: 'SFI', ssn: 'SSN', kp: 'Kp', a: 'A', drap: 'DRAP' };

  function gauges() {
    document.querySelectorAll('.hcd-gauge').forEach(function (el) {
      var k = el.getAttribute('data-k'), v = parseFloat(el.getAttribute('data-v')), Z = ZONES[k];
      if (!Z || isNaN(v)) return;
      var cx = 60, cy = 60, r = 46;
      function pt(val, rad) { var a = Math.PI * (1 - Math.min(Math.max(val, 0), Z.max) / Z.max); return [cx + rad * Math.cos(a), cy - rad * Math.sin(a)]; }
      var svg = '<svg viewBox="0 0 120 74" role="img" aria-label="' + NAMES[k] + ' ' + v + '">';
      Z.z.forEach(function (z) {
        var p1 = pt(z[0], r), p2 = pt(z[1], r);
        svg += '<path d="M' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1) + '" stroke="' + ZC[z[2]] + '" stroke-width="10" fill="none"/>';
      });
      var n = pt(v, r - 4);
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + n[0].toFixed(1) + '" y2="' + n[1].toFixed(1) + '" class="hcd-needle" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="5" class="hcd-needle-hub"/>' +
        '<text x="6" y="72" class="hcd-gl">0</text><text x="114" y="72" text-anchor="end" class="hcd-gl">' + Z.max + '</text></svg>' +
        '<div class="hcd-gn">' + NAMES[k] + ' <b class="hcd-gv2">' + el.getAttribute('data-v') + '</b></div>';
      el.innerHTML = svg;
    });
  }

  var HF = ['160m', '80m', '60m', '40m', '30m', '20m', '17m', '15m', '12m', '10m'];
  var NOT_ON3 = { '160m': 1, '60m': 1, '17m': 1, '12m': 1 };
  function bandbars(lang, logIn) {
    var t = T[lang] || T.en;
    document.querySelectorAll('.hcd-bandbar').forEach(function (el) {
      var spots = {}, reach = [];
      try { spots = JSON.parse(el.getAttribute('data-spots')); } catch (e) {}
      try { reach = JSON.parse(el.getAttribute('data-reach')); } catch (e) {}
      var counts = el.getAttribute('data-mode') === 'counts';
      var mine = {};
      reach.forEach(function (r) { mine[r.b] = { km: r.km, est: r.est }; });
      if (logIn) {
        var st = bandStats(logIn(el.getAttribute('data-from'), el.getAttribute('data-to')));
        Object.keys(st).forEach(function (b) { if (!mine[b] || st[b].km > mine[b].km) mine[b] = { km: st[b].km, est: false }; });
      }
      var maxC = 1; HF.forEach(function (b) { if ((spots[b] || 0) > maxC) maxC = spots[b]; });
      var h = '';
      HF.forEach(function (b) {
        var nd = spots[b] < 0, v = nd ? 0 : (spots[b] || 0), lock = NOT_ON3[b], m = mine[b];
        var w = counts ? v / maxC * 100 : Math.min(v, 20000) / 200;
        var cls = lock ? 'is-lock' : (v ? (counts ? 'is-on' : (v >= 9000 ? 'is-far' : v >= 3000 ? 'is-mid' : 'is-near')) : 'is-off');
        h += '<div class="hcd-bb-row ' + (lock ? 'lock' : '') + '"><span class="hcd-bb-b">' + b + '</span><span class="hcd-bb-track"><span class="hcd-bb-fill ' + cls + '" style="width:' + w.toFixed(1) + '%"></span>';
        if (m && !counts) h += '<span class="hcd-bb-me" style="left:' + (Math.min(m.km, 20000) / 200).toFixed(1) + '%" title="' + t.me + ': ' + (m.est ? '~' : '') + fmtKm(m.km) + ' km"></span>';
        h += '</span><span class="hcd-bb-v">' + (lock ? t.notOn3 : (nd ? '<i class="hcd-bb-nd">' + t.noData + '</i>' : counts ? v + ' ' + t.spots : (v ? fmtKm(v) + ' km' : '0'))) +
          (m ? ' <b class="hcd-bb-mine">' + t.me + ' ' + (m.est ? '~' : '') + fmtKm(m.km) + ' km</b>' : '') + '</span></div>';
      });
      el.innerHTML = h;
    });
  }

  function lightbox() {
    var ov = document.createElement('div');
    ov.className = 'hcd-lbox';
    ov.innerHTML = '<img alt=""><p></p>';
    document.body.appendChild(ov);
    function close() { ov.classList.remove('open'); }
    ov.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a.hcd-lb');
      if (!a) return;
      e.preventDefault();
      var img = a.querySelector('img');
      ov.querySelector('img').src = a.getAttribute('href');
      ov.querySelector('img').alt = img ? img.alt : '';
      ov.querySelector('p').textContent = img ? img.alt : '';
      ov.classList.add('open');
    });
  }

  /* ── ENTRIES: open on demand ── */
  function openEntry(id) {
    var art = document.getElementById(id);
    if (!art) return;
    var d = art.querySelector('details.hcd-entry-d');
    if (d) d.open = true;
    art.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ── CALENDAR ── */
  function calendar(t, entries) {
    var box = document.getElementById('hcdCal');
    if (!box || !entries.length) return;
    var byDay = {};
    entries.forEach(function (e) { (byDay[e.date] = byDay[e.date] || []).push(e); });
    var newest = entries.map(function (e) { return e.date; }).sort().pop();
    var y = +newest.slice(0, 4), m = +newest.slice(5, 7) - 1;
    function draw() {
      var first = new Date(Date.UTC(y, m, 1)), days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      var lead = (first.getUTCDay() + 6) % 7;
      var h = '<div class="hcd-cal-head"><button type="button" data-step="-1" aria-label="' + t.prev + '">‹</button><strong>' + t.mon[m] + ' ' + y + '</strong><button type="button" data-step="1" aria-label="' + t.next + '">›</button></div><div class="hcd-cal-grid">';
      t.wd.forEach(function (w) { h += '<span class="hcd-cal-wd">' + w + '</span>'; });
      for (var i = 0; i < lead; i++) h += '<span></span>';
      for (var d = 1; d <= days; d++) {
        var key = y + '-' + ('0' + (m + 1)).slice(-2) + '-' + ('0' + d).slice(-2), list = byDay[key];
        if (list) {
          var label = list.map(function (e) { return e.id + ' ' + e.time + ' UTC'; }).join(', ');
          h += '<button type="button" class="hcd-cal-day has" data-id="' + list[list.length - 1].id.toLowerCase() + '" title="' + label + '" aria-label="' + d + ': ' + label + '">' + d + '<i></i></button>';
        } else h += '<span class="hcd-cal-day">' + d + '</span>';
      }
      box.innerHTML = h + '</div>';
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-step')) { m += +b.getAttribute('data-step'); if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } draw(); return; }
      if (b.hasAttribute('data-id')) openEntry(b.getAttribute('data-id'));
    });
    draw();
  }

  /* ── SPACE WEATHER from the entries (two small charts, one scale each) ── */
  function spaceWx(t, entries) {
    var box = document.getElementById('hcdWx');
    if (!box) return;
    var pts = entries.slice().sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
    function spark(title, key, color) {
      var W = 320, H = 90, P = 22, vals = pts.map(function (p) { return +p[key]; });
      var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
      if (hi === lo) { hi += 1; lo -= 1; }
      var x = function (i) { return pts.length < 2 ? W / 2 : P + i * (W - 2 * P) / (pts.length - 1); };
      var yv = function (v) { return H - P - (v - lo) / (hi - lo) * (H - 2 * P); };
      var line = pts.map(function (p, i) { return x(i).toFixed(1) + ',' + yv(+p[key]).toFixed(1); }).join(' ');
      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + title + '"><line x1="' + P + '" x2="' + (W - P) + '" y1="' + (H - P) + '" y2="' + (H - P) + '" class="hcd-axis"/>' +
        '<polyline points="' + line + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round"/>';
      pts.forEach(function (p, i) {
        var v = +p[key];
        svg += '<g><title>' + p.id + ', ' + p.date + ' ' + p.time + ' UTC: ' + v + '</title><circle cx="' + x(i) + '" cy="' + yv(v) + '" r="10" fill="transparent"/><circle cx="' + x(i) + '" cy="' + yv(v) + '" r="4" fill="' + color + '" stroke="var(--c-surface)" stroke-width="2"/></g>';
        if (i === 0 || i === pts.length - 1) svg += '<text x="' + x(i) + '" y="' + (yv(v) - 9) + '" text-anchor="middle" class="hcd-svgt">' + v + '</text>';
        svg += '<text x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="middle" class="hcd-svgt hcd-svgt--dim">' + p.id.replace('HC-', '') + '</text>';
      });
      return '<figure><figcaption>' + title + '</figcaption>' + svg + '</svg></figure>';
    }
    box.innerHTML = spark(t.sfiT, 'sfi', 'var(--hcd-amber)') + spark(t.kpT, 'kp', 'var(--hcd-violet)');
  }

  /* ── TRENDS from the whole log ── */
  function trends(t, all) {
    var used = BANDS.filter(function (b) { return all.some(function (q) { return q.band === b; }); });

    // heatmap band x UTC hour
    var heat = document.getElementById('hcdHeat');
    if (heat) {
      var cnt = {}, max = 0;
      all.forEach(function (q) { var k = q.band + '|' + (+q.dt.slice(8, 10)); cnt[k] = (cnt[k] || 0) + 1; if (cnt[k] > max) max = cnt[k]; });
      var h = '<table class="hcd-heat"><thead><tr><th>' + t.band + '</th>';
      for (var hr = 0; hr < 24; hr++) h += '<th>' + ('0' + hr).slice(-2) + '</th>';
      h += '</tr></thead><tbody>';
      used.forEach(function (b) {
        h += '<tr><th>' + b + '</th>';
        for (var hr = 0; hr < 24; hr++) {
          var n = cnt[b + '|' + hr] || 0, a = n ? (0.15 + 0.85 * n / max) : 0;
          h += '<td title="' + b + ', ' + ('0' + hr).slice(-2) + ':00 UTC: ' + n + ' ' + t.qsos + '"' + (n ? ' style="background:rgba(14,138,80,' + a.toFixed(2) + ')"' : '') + '></td>';
        }
        h += '</tr>';
      });
      heat.innerHTML = h + '</tbody></table><p class="hcd-note hcd-heat-note">' + t.heatNote + ' ' + t.hour + ' 00 to 23.</p>';
    }

    // QSOs per week (Monday start)
    var wk = document.getElementById('hcdWeeks');
    if (wk && all.length) {
      var weeks = {};
      all.forEach(function (q) {
        var d = new Date(Date.UTC(+q.dt.slice(0, 4), +q.dt.slice(4, 6) - 1, +q.dt.slice(6, 8)));
        d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7);
        var k = d.toISOString().slice(0, 10);
        weeks[k] = (weeks[k] || 0) + 1;
      });
      var keys = Object.keys(weeks).sort(), first = new Date(keys[0] + 'T00:00:00Z'), last = new Date(keys[keys.length - 1] + 'T00:00:00Z'), list = [];
      for (var d = first; d <= last; d = new Date(d.getTime() + 7 * 864e5)) { var k = d.toISOString().slice(0, 10); list.push([k, weeks[k] || 0]); }
      var W = 720, H = 160, P = 26, bw = (W - P - 6) / list.length, top = Math.max.apply(null, list.map(function (r) { return r[1]; }));
      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t.qsos + '"><line x1="' + P + '" x2="' + W + '" y1="' + (H - 20) + '" y2="' + (H - 20) + '" class="hcd-axis"/>' +
        '<text x="' + (P - 4) + '" y="16" text-anchor="end" class="hcd-svgt hcd-svgt--dim">' + top + '</text>';
      list.forEach(function (r, i) {
        var bh = r[1] ? Math.max(2, r[1] / top * (H - 40)) : 0, x = P + i * bw + 1;
        svg += '<g><title>' + t.week + ' ' + r[0] + ': ' + r[1] + ' ' + t.qsos + '</title><rect x="' + x + '" y="20" width="' + Math.max(1, bw - 2) + '" height="' + (H - 40) + '" fill="transparent"/>' +
          (bh ? '<rect x="' + x + '" y="' + (H - 20 - bh) + '" width="' + Math.max(1, bw - 2) + '" height="' + bh + '" rx="2" fill="var(--hcd-cyan2)"/>' : '') + '</g>';
        if (r[0].slice(8, 10) <= '07') svg += '<text x="' + x + '" y="' + (H - 6) + '" class="hcd-svgt hcd-svgt--dim">' + t.mon[+r[0].slice(5, 7) - 1].slice(0, 3) + '</text>';
      });
      wk.innerHTML = svg + '</svg>';
    }

    // farthest per band per month
    var far = document.getElementById('hcdFar');
    if (far) {
      var fm = {}, months = {};
      all.forEach(function (q) { var mo = q.dt.slice(0, 6), k = mo + '|' + q.band; months[mo] = 1; if (!fm[k] || q.km > fm[k].km) fm[k] = q; });
      var h2 = '<table class="hcd-table"><thead><tr><th>' + t.month + '</th>';
      used.forEach(function (b) { h2 += '<th class="num">' + b + '</th>'; });
      h2 += '</tr></thead><tbody>';
      Object.keys(months).sort().reverse().forEach(function (mo) {
        h2 += '<tr><td>' + t.mon[+mo.slice(4, 6) - 1] + ' ' + mo.slice(0, 4) + '</td>';
        used.forEach(function (b) { var q = fm[mo + '|' + b]; h2 += '<td class="num"' + (q && q.country ? ' title="' + esc(q.country) + '"' : '') + '>' + (q && q.km ? fmtKm(q.km) : '') + '</td>'; });
        h2 += '</tr>';
      });
      far.innerHTML = h2 + '</tbody></table>';
    }
  }

  function fail(lang) {
    var t = T[lang] || T.en;
    bandbars(lang, null);
    document.querySelectorAll('.hcd-log').forEach(function (el) { el.textContent = t.err; });
    document.querySelectorAll('.hcd-logsum').forEach(function (el) { el.textContent = ''; });
    var tbl = document.getElementById('hcdAnalysis');
    if (tbl) tbl.innerHTML = '<tbody><tr><td>' + t.err + '</td></tr></tbody>';
    var heat = document.getElementById('hcdHeat');
    if (heat) heat.innerHTML = '<p class="hcd-note" style="padding:.6rem .8rem;margin:0;">' + t.err + '</p>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.querySelector('.hcd-page');
    if (!page) return;
    var lang = page.getAttribute('data-lang') || 'en';
    var entries = [];
    try { entries = JSON.parse(document.getElementById('hcdData').textContent); } catch (e) {}
    gauges();
    bandbars(lang, null);
    lightbox();
    calendar(T[lang] || T.en, entries);
    spaceWx(T[lang] || T.en, entries);
    if (location.hash && /^#hc-\d+$/.test(location.hash)) openEntry(location.hash.slice(1));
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
