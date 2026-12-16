/* Qureshi Designer Audio Studio. All processing is local; only anonymous usage counters are sent. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var D = QDSP.defaults();
  var P = JSON.parse(JSON.stringify(D));
  var st = { name: 'audio', sr: 44100, orig: null, proc: null, info: null, dur: 0, ctx: null, src: null, playing: false, t0: 0, off: 0, loop: false, ab: 'proc', view: 'wave', fmt: 'wav', busy: false, jobId: 0, dirty: false, peaks: null, procPeaks: null, spec: null, gains: { orig: 1, proc: 1 } };
  var flag = null, flagArr = null, worker = null;

  // ---------- helpers
  function fmtT(s) { s = Math.max(0, s || 0); var m = Math.floor(s / 60); return m + ':' + (s % 60).toFixed(1).padStart(4, '0'); }
  function setStatus(t, mode) { $('status').textContent = t; $('led').className = 'aud-led' + (mode ? ' ' + mode : ''); }
  function track(type) {
    try {
      var vid = localStorage.getItem('qd-vid'); if (!vid) { vid = crypto.randomUUID(); localStorage.setItem('qd-vid', vid); }
      var sid = sessionStorage.getItem('qd-sid'); if (!sid) { sid = crypto.randomUUID(); sessionStorage.setItem('qd-sid', sid); }
      var body = JSON.stringify({ t: type, vid: vid, sid: sid, path: location.pathname, ref: document.referrer });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/track', new Blob([body], { type: 'text/plain' }));
      else fetch('/api/track', { method: 'POST', body: body, keepalive: true });
    } catch (e) {}
  }

  // ---------- header: theme and auth
  var themeSel = $('theme');
  try { var th = localStorage.getItem('qd-theme'); if (th) themeSel.value = th; } catch (e) {}
  themeSel.onchange = function () {
    var t = themeSel.value, light = /^(light|rose|mint|sky)$/.test(t);
    document.documentElement.classList.toggle('dark', !light);
    if (t === 'dark' || t === 'light') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
    try { localStorage.setItem('qd-theme', t); } catch (e) {}
  };
  fetch('/api/me', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) {
    var u = j && j.user, box = $('auth');
    if (!u) { box.innerHTML = '<a class="qdx-signin" href="/api/auth/google/start?return=/audio/">Sign in</a>'; return; }
    var esc = function (t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    box.innerHTML = '<button type="button" class="qdx-avatar" aria-haspopup="true" aria-expanded="false" aria-label="Account menu"><img alt="" src="' + esc(u.picture || '/img/icon-192.png') + '"></button>' +
      '<div class="qdx-pop card" hidden><div class="qdx-who" style="padding:.5rem .7rem"><strong style="display:block;font-size:.9rem">' + esc(u.name) + '</strong><span style="font-size:.75rem;color:var(--mute)">' + esc(u.email) + '</span></div>' +
      '<a href="/">Caption studio</a><a href="/audio/">Audio Studio</a>' + (u.isAdmin ? '<a href="/admin">Admin panel</a>' : '') + '<button type="button" id="so">Sign out</button></div>';
    var btn = box.querySelector('.qdx-avatar'), pop = box.querySelector('.qdx-pop');
    function close() { pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.onclick = function (e) { e.stopPropagation(); pop.hidden = !pop.hidden; btn.setAttribute('aria-expanded', String(!pop.hidden)); };
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    $('so').onclick = function () { fetch('/api/logout', { method: 'POST', credentials: 'same-origin' }).then(function () { location.reload(); }); };
  }).catch(function () {});

  // ---------- worker
  function startWorker() {
    worker = new Worker('/audio/dsp.worker.js');
    try { if (typeof SharedArrayBuffer !== 'undefined') { flag = new SharedArrayBuffer(4); flagArr = new Int32Array(flag); } } catch (e) { flag = null; }
    worker.onmessage = function (e) {
      var m = e.data;
      if (m.type === 'ready') { st.info0 = m.info; }
      else if (m.type === 'progress') { if (m.id === st.jobId) setStatus('Processing ' + Math.round(m.p * 100) + '%', 'busy'); }
      else if (m.type === 'done') {
        if (m.id !== st.jobId) return;
        st.proc = m.channels; st.info = m.info; st.busy = false; st.procPeaks = null;
        st.gains.proc = 1; computeMatch(); buildBuffers(); drawAll(); updateReadout();
        setStatus(st.dirty ? 'Updating...' : 'Ready', st.dirty ? 'busy' : 'on');
        if (st.dirty) schedule(0);
        if (st.playing) restartPlayback();
      }
      else if (m.type === 'cancelled') { if (st.dirty) schedule(0); }
      else if (m.type === 'error') { st.busy = false; setStatus('Processing failed: ' + m.message); }
    };
  }

  var timer = null;
  function schedule(ms) {
    if (!st.orig) return;
    st.dirty = true; clearTimeout(timer); if (!st.busy) setStatus('Updating...', 'busy');
    timer = setTimeout(run, ms == null ? 350 : ms);
  }
  function run() {
    if (!st.orig) return;
    if (st.busy) { // cancel current job, the 'cancelled' reply re-runs
      if (flagArr) Atomics.store(flagArr, 0, -1);
      return;
    }
    st.dirty = false; st.busy = true; st.jobId++;
    if (flagArr) Atomics.store(flagArr, 0, st.jobId);
    setStatus('Processing 0%', 'busy');
    worker.postMessage({ cmd: 'process', id: st.jobId, params: JSON.parse(JSON.stringify(P)) });
  }

  // ---------- loading audio
  function getCtx() { if (!st.ctx) st.ctx = new (window.AudioContext || window.webkitAudioContext)(); return st.ctx; }
  function loadChannels(chs, sr, name) {
    stop(); st.off = 0;
    st.orig = chs; st.sr = sr; st.name = name; st.dur = chs[0].length / sr; st.proc = null; st.info = null; st.peaks = null; st.procPeaks = null; st.spec = null;
    $('empty').style.display = 'none';
    ['play', 'loop'].forEach(function (i) { $(i).disabled = false; });
    document.querySelectorAll('#abSeg button').forEach(function (b) { b.disabled = false; });
    $('dl').disabled = false;
    // original copies for the worker, keep a copy here for playback/drawing
    var copy = chs.map(function (c) { return new Float32Array(c); });
    if (worker) worker.terminate(); startWorker();
    worker.postMessage({ cmd: 'init', channels: copy, sr: sr, flag: flag }, copy.map(function (c) { return c.buffer; }));
    st.origLufs = QDSP.analyze(chs, sr);
    buildBuffers(); drawAll(); updateReadout();
    setStatus('Cleaning...', 'busy'); schedule(0);
    track('audio_open');
  }
  function decodeFile(f) {
    if (!f) return;
    setStatus('Reading ' + f.name + '...', 'busy');
    f.arrayBuffer().then(function (ab) {
      var ctx = getCtx();
      return new Promise(function (res, rej) { ctx.decodeAudioData(ab, res, rej); });
    }).then(function (buf) {
      var chs = []; for (var c = 0; c < Math.min(2, buf.numberOfChannels); c++) chs.push(new Float32Array(buf.getChannelData(c)));
      if (buf.duration > 1800) throw new Error('This file is longer than 30 minutes. Please use a shorter clip.');
      loadChannels(chs, buf.sampleRate, f.name.replace(/\.[^.]+$/, ''));
    }).catch(function (e) { setStatus('Could not open this file. ' + (e && e.message ? e.message : 'Try WAV or MP3.')); $('empty').style.display = ''; });
  }
  function demoSound() {
    var sr = 44100, dur = 9, n = sr * dur, x = new Float32Array(n), t, i;
    // speech-like voiced bursts: harmonic stack with syllable envelope and pitch drift
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; }
    var ph = 0, phr = 0;
    for (i = 0; i < n; i++) {
      t = i / sr;
      var syl = Math.max(0, Math.sin(2 * Math.PI * 3.1 * t)), word = (t % 3 < 2.1) ? 1 : 0, env = Math.pow(syl, 0.7) * word;
      var f0 = 115 + 18 * Math.sin(2 * Math.PI * 0.45 * t) + 10 * Math.sin(2 * Math.PI * 1.7 * t);
      ph += 2 * Math.PI * f0 / sr; var v = 0;
      for (var h = 1; h <= 14; h++) v += Math.sin(h * ph) / (h * 0.9) * (1 + 0.8 * Math.sin(h * 0.45 + 6 * t * (h % 3 === 0 ? 1 : 0)));
      var form = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.8 * t);
      x[i] = env * v * 0.16 * (0.6 + 0.4 * form);
      x[i] += env * rnd() * 0.04; // breath
    }
    // add a click or two, echo, hum + hiss noise and a bit of room
    var y = new Float32Array(n), d1 = Math.round(0.28 * sr);
    for (i = 0; i < n; i++) y[i] = x[i] + (i >= d1 ? 0.42 * x[i - d1] : 0) + (i >= 2 * d1 ? 0.18 * x[i - 2 * d1] : 0);
    for (i = 0; i < n; i++) { t = i / sr; y[i] += 0.012 * Math.sin(2 * Math.PI * 50 * t) + 0.006 * Math.sin(2 * Math.PI * 150 * t) + rnd() * 0.05; }
    [2.2, 5.6, 7.3].forEach(function (c) { var k = Math.round(c * sr); y[k] += 0.5; y[k + 1] -= 0.4; });
    loadChannels([y], sr, 'demo-sound');
  }

  // ---------- playback
  function activeBuf() { return st.ab === 'orig' ? st.bufO : st.bufP || st.bufO; }
  function mkBuf(chs, sr) { var b = getCtx().createBuffer(chs.length, chs[0].length, sr); for (var c = 0; c < chs.length; c++) b.copyToChannel(chs[c], c); return b; }
  function buildBuffers() {
    if (!st.orig) return;
    st.bufO = mkBuf(st.orig, st.sr);
    st.bufP = st.proc ? mkBuf(st.proc, st.sr) : null;
  }
  function computeMatch() {
    st.gains.orig = 1;
    if ($('match').checked && st.info && st.origLufs && st.info.lufs > -69 && st.origLufs.lufs > -69) {
      var g = Math.pow(10, (st.info.lufs - st.origLufs.lufs) / 20);
      st.gains.orig = Math.min(g, 0.99 / Math.max(1e-4, Math.pow(10, st.origLufs.peakDb / 20)));
    }
  }
  function curTime() { if (!st.playing) return st.off; var t = st.off + (st.ctx.currentTime - st.t0); if (st.loop && st.dur) t = t % st.dur; return Math.min(t, st.dur); }
  function play() {
    if (!st.orig) return; var ctx = getCtx(); if (ctx.state === 'suspended') ctx.resume();
    stopSrc(); var b = activeBuf(); if (!b) return;
    if (st.off >= st.dur - 0.02) st.off = 0;
    var s = ctx.createBufferSource(); s.buffer = b; s.loop = st.loop;
    var g = ctx.createGain(); g.gain.value = st.ab === 'orig' ? st.gains.orig : 1; st.gain = g;
    var an = ctx.createAnalyser(); an.fftSize = 1024; st.an = an;
    s.connect(g); g.connect(an); an.connect(ctx.destination);
    s.onended = function () { if (st.src === s && !st.loop) { st.playing = false; st.off = 0; $('play').textContent = 'Play'; } };
    s.start(0, st.off); st.src = s; st.t0 = ctx.currentTime; st.playing = true; $('play').textContent = 'Pause';
  }
  function stopSrc() { if (st.src) { st.src.onended = null; try { st.src.stop(); } catch (e) {} st.src.disconnect(); st.src = null; } }
  function pause() { if (st.playing) { st.off = curTime(); } stopSrc(); st.playing = false; $('play').textContent = 'Play'; }
  function stop() { stopSrc(); st.playing = false; st.off = 0; $('play').textContent = 'Play'; }
  function restartPlayback() { var t = curTime(); st.off = t; play(); }
  $('play').onclick = function () { st.playing ? pause() : play(); };
  $('loop').onclick = function () { st.loop = !st.loop; this.setAttribute('aria-pressed', st.loop); this.classList.toggle('btn-primary', st.loop); if (st.playing) restartPlayback(); };
  $('match').onchange = function () { computeMatch(); if (st.gain && st.ab === 'orig') st.gain.gain.value = st.gains.orig; };
  document.querySelectorAll('#abSeg button').forEach(function (b) {
    b.onclick = function () {
      st.ab = b.dataset.m; document.querySelectorAll('#abSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      if (st.playing) restartPlayback(); drawAll();
    };
  });
  document.querySelectorAll('#viewSeg button').forEach(function (b) {
    b.onclick = function () { st.view = b.dataset.v; document.querySelectorAll('#viewSeg button').forEach(function (x) { x.classList.toggle('on', x === b); }); drawAll(); };
  });

  // ---------- drawing
  var cv = $('cv'), cx = cv.getContext('2d');
  function size() { var r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(10, r.width * d); cv.height = Math.max(10, r.height * d); }
  function cssv(n, f) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f; }
  function peaksOf(chs, W) {
    var n = chs[0].length, out = new Float32Array(W * 2), step = n / W;
    for (var x = 0; x < W; x++) { var a = Math.floor(x * step), b = Math.min(n, Math.floor((x + 1) * step) + 1), mn = 0, mx = 0; for (var i = a; i < b; i += Math.max(1, ((b - a) / 64) | 0)) { var v = chs[0][i]; if (v < mn) mn = v; if (v > mx) mx = v; } out[x * 2] = mn; out[x * 2 + 1] = mx; }
    return out;
  }
  function specOf(chs, sr, W, H) {
    var N = 1024, fft = QDSP.getFFT(N), n = chs[0].length, img = new Uint8ClampedArray(W * H * 4), re = new Float32Array(N), im = new Float32Array(N), win = new Float32Array(N);
    for (var i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
    for (var x = 0; x < W; x++) {
      var s = Math.floor(x / W * (n - N)); if (s < 0) s = 0;
      for (i = 0; i < N; i++) { re[i] = (chs[0][s + i] || 0) * win[i]; im[i] = 0; }
      fft(re, im, false);
      for (var y = 0; y < H; y++) {
        var f = Math.pow(y / H, 2.0) * 0.5 * N * 0.9 + 1, k = Math.min(N / 2 - 1, f | 0), m = Math.sqrt(re[k] * re[k] + im[k] * im[k]) / N * 4, db = 20 * Math.log10(m + 1e-9), v = Math.max(0, Math.min(1, (db + 100) / 70));
        var o = ((H - 1 - y) * W + x) * 4; img[o] = 255 * Math.min(1, v * 1.8); img[o + 1] = 255 * Math.pow(v, 2.2) * 0.9; img[o + 2] = 255 * (0.35 + 0.65 * v) * (v > 0.05 ? 1 : 0.3); img[o + 3] = 255;
      }
    }
    return img;
  }
  var specCache = {};
  function drawAll() {
    size(); var W = cv.width, H = cv.height; cx.clearRect(0, 0, W, H);
    if (!st.orig) return;
    var show = st.ab === 'orig' || !st.proc ? st.orig : st.proc, key = (show === st.orig ? 'o' : 'p');
    if (st.view === 'wave') {
      var pk = peaksOf(show, W), acc = cssv('--accent', '#34e39a'), fg = cssv('--mute', '#888');
      cx.strokeStyle = fg; cx.globalAlpha = .35; cx.beginPath(); cx.moveTo(0, H / 2); cx.lineTo(W, H / 2); cx.stroke(); cx.globalAlpha = 1;
      cx.fillStyle = key === 'o' ? fg : acc;
      for (var x = 0; x < W; x++) { var a = H / 2 - pk[x * 2 + 1] * H * 0.46 * 1.0, b = H / 2 - pk[x * 2] * H * 0.46; cx.fillRect(x, a, 1, Math.max(1, b - a)); }
    } else {
      var w = Math.min(W, 700), h = 160, im = new ImageData(specOf(show, st.sr, w, h), w, h), oc = document.createElement('canvas'); oc.width = w; oc.height = h; oc.getContext('2d').putImageData(im, 0, 0);
      cx.imageSmoothingEnabled = true; cx.drawImage(oc, 0, 0, W, H);
    }
    drawHead();
  }
  function drawHead() {
    if (!st.orig) return;
    // overlay playhead using a separate draw: redraw is cheap enough via CSS element
    var ph = $('ph'); if (!ph) { ph = document.createElement('div'); ph.id = 'ph'; ph.style.cssText = 'position:absolute;top:0;bottom:0;width:2px;background:var(--fg);pointer-events:none;opacity:.85'; $('screen').appendChild(ph); }
    ph.style.left = (st.dur ? curTime() / st.dur * 100 : 0) + '%';
    $('time').textContent = fmtT(curTime()) + ' / ' + fmtT(st.dur);
  }
  function seekFromEvent(e) { if (!st.orig) return; var r = cv.getBoundingClientRect(), x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); st.off = x * st.dur; if (st.playing) play(); drawHead(); }
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); seekFromEvent(e); cv.onpointermove = seekFromEvent; });
  cv.addEventListener('pointerup', function () { cv.onpointermove = null; });
  window.addEventListener('resize', function () { drawAll(); });
  function updateReadout() {
    var i = st.info, o = st.origLufs;
    var l = i ? i.lufs : (o ? o.lufs : null);
    $('lufs').textContent = l != null && l > -69 ? l.toFixed(1) + ' LUFS' : '-- LUFS';
    var e = $('echoInfo'); e.textContent = i && i.echo ? 'Echo found at ' + i.echo.ms + ' ms (' + i.echo.type + ')' : (i ? 'No clear echo found' : '');
  }
  (function loop() {
    if (st.playing) {
      drawHead();
      if (st.an) { var buf = new Float32Array(st.an.fftSize); st.an.getFloatTimeDomainData(buf); var p = 0; for (var i = 0; i < buf.length; i++) p = Math.max(p, Math.abs(buf[i])); var db = 20 * Math.log10(p + 1e-6); $('meterBar').style.width = Math.max(0, Math.min(100, (db + 60) / 60 * 100)) + '%'; $('meterTxt').textContent = db.toFixed(0) + ' dB'; }
    } else { $('meterBar').style.width = '0'; }
    requestAnimationFrame(loop);
  })();

  // ---------- knobs
  var knobs = [];
  function knob(host, label, get, set, o) {
    o = o || {}; var min = o.min == null ? 0 : o.min, max = o.max == null ? 100 : o.max, def = o.def == null ? get() : o.def, unit = o.unit || '', step = o.step || 1;
    var el = document.createElement('div'); el.className = 'aud-knob';
    el.innerHTML = '<div class="dial" tabindex="0" role="slider" aria-label="' + label + '" aria-valuemin="' + min + '" aria-valuemax="' + max + '"><svg viewBox="0 0 68 68"><circle cx="34" cy="34" r="31" fill="none" stroke="currentColor" stroke-opacity=".15" stroke-width="3" stroke-dasharray="146 49" transform="rotate(135 34 34)" stroke-linecap="round"/><circle class="arc" cx="34" cy="34" r="31" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" transform="rotate(135 34 34)"/></svg><div class="ptr"></div></div><div class="v"></div><div class="n">' + label + '</div>';
    var dial = el.firstChild, arc = el.querySelector('.arc'), vEl = el.querySelector('.v'), ptr = el.querySelector('.ptr'), LEN = 2 * Math.PI * 31 * 0.75;
    function paint() {
      var v = get(), f = (v - min) / (max - min); ptr.style.transform = 'rotate(' + (-135 + f * 270) + 'deg)';
      var c = min < 0 && max > 0 ? (0 - min) / (max - min) : 0, a = Math.min(f, c), b = Math.max(f, c);
      arc.setAttribute('stroke-dasharray', '0 ' + (a * LEN) + ' ' + (Math.max(0.01, (b - a) * LEN)) + ' 999'); arc.setAttribute('stroke-dashoffset', '0');
      vEl.textContent = (o.fmt ? o.fmt(v) : (Math.round(v * 10) / 10) + unit); dial.setAttribute('aria-valuenow', v);
    }
    function commit(v) { v = Math.max(min, Math.min(max, Math.round(v / step) * step)); if (v === get()) return; set(v); paint(); clearPreset(); schedule(); }
    var sy = 0, sv = 0;
    dial.addEventListener('pointerdown', function (e) { dial.setPointerCapture(e.pointerId); sy = e.clientY; sv = get(); dial.onpointermove = function (ev) { commit(sv + (sy - ev.clientY) / 150 * (max - min)); }; e.preventDefault(); });
    dial.addEventListener('pointerup', function () { dial.onpointermove = null; });
    dial.addEventListener('dblclick', function () { commit(def); });
    dial.addEventListener('wheel', function (e) { e.preventDefault(); commit(get() - Math.sign(e.deltaY) * Math.max(step, (max - min) / 50)); }, { passive: false });
    dial.addEventListener('keydown', function (e) { var d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); commit(get() + d * Math.max(step, (max - min) / 50)); } });
    host.appendChild(el); knobs.push(paint); paint(); return el;
  }
  function refreshKnobs() { knobs.forEach(function (p) { p(); }); }

  var C = P.clean, E = P.eq, F = P.fx;
  knob($('k-clean'), 'Noise', function () { return C.noise; }, function (v) { C.noise = v; }, { def: 0 });
  knob($('k-clean'), 'Echo', function () { return C.echo; }, function (v) { C.echo = v; });
  knob($('k-clean'), 'Room', function () { return C.room; }, function (v) { C.room = v; });
  knob($('k-clean'), 'Clicks', function () { return C.clicks; }, function (v) { C.clicks = v; });
  knob($('k-clean'), 'De-esser', function () { return C.deess; }, function (v) { C.deess = v; });
  knob($('k-clean'), 'Leveler', function () { return C.leveler; }, function (v) { C.leveler = v; });
  knob($('k-clean'), 'Room tone', function () { return C.roomTone; }, function (v) { C.roomTone = v; }, { def: 25 });
  knob($('k-eq'), 'Low cut', function () { return E.low; }, function (v) { E.low = v; E.preset = 'custom'; $('eqPreset').value = 'custom'; });
  knob($('k-eq'), 'Warmth', function () { return E.warm; }, function (v) { E.warm = v; E.preset = 'custom'; $('eqPreset').value = 'custom'; }, { min: -6, max: 6, step: 0.5, def: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' dB'; } });
  knob($('k-eq'), 'Clarity', function () { return E.clar; }, function (v) { E.clar = v; E.preset = 'custom'; $('eqPreset').value = 'custom'; }, { min: -6, max: 6, step: 0.5, def: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' dB'; } });
  knob($('k-eq'), 'Air', function () { return E.air; }, function (v) { E.air = v; E.preset = 'custom'; $('eqPreset').value = 'custom'; }, { min: -6, max: 6, step: 0.5, def: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' dB'; } });
  knob($('k-eq'), 'Saturation', function () { return E.sat; }, function (v) { E.sat = v; E.preset = 'custom'; $('eqPreset').value = 'custom'; });
  knob($('k-delay'), 'Amount', function () { return F.delay.amount; }, function (v) { F.delay.amount = v; });
  knob($('k-delay'), 'Time', function () { return F.delay.time; }, function (v) { F.delay.time = v; }, { min: 50, max: 1000, step: 10, def: 300, unit: ' ms' });
  knob($('k-delay'), 'Repeats', function () { return F.delay.repeats; }, function (v) { F.delay.repeats = v; }, { def: 40 });
  knob($('k-char'), 'Amount', function () { return F.char.amount; }, function (v) { F.char.amount = v; });
  knob($('k-char'), 'Signal', function () { return F.char.signal; }, function (v) { F.char.signal = v; }, { def: 50 });
  knob($('k-char'), 'Static', function () { return F.char.stat; }, function (v) { F.char.stat = v; });
  knob($('k-choir'), 'Amount', function () { return F.choir.amount; }, function (v) { F.choir.amount = v; }, { def: 50 });
  knob($('k-choir'), 'Spread', function () { return F.choir.spread; }, function (v) { F.choir.spread = v; }, { def: 60 });
  knob($('k-choir'), 'Motion', function () { return F.choir.mod; }, function (v) { F.choir.mod = v; }, { def: 40 });
  knob($('k-width'), 'Width', function () { return F.width.amount; }, function (v) { F.width.amount = v; });
  knob($('k-end'), 'Fade in', function () { return F.ending.fadeIn; }, function (v) { F.ending.fadeIn = v; }, { min: 0, max: 5, step: 0.1, def: 0, unit: ' s' });
  knob($('k-end'), 'Fade out', function () { return F.ending.fadeOut; }, function (v) { F.ending.fadeOut = v; }, { min: 0, max: 8, step: 0.1, def: 0, unit: ' s' });
  knob($('k-end'), 'Echo tail', function () { return F.ending.echoTail; }, function (v) { F.ending.echoTail = v; });
  knob($('k-pitch'), 'Semitones', function () { return F.pitch.semis; }, function (v) { F.pitch.semis = v; }, { min: -12, max: 12, step: 0.5, def: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + ' st'; } });

  $('cleanOn').onchange = function () { C.on = this.checked; clearPreset(); schedule(); };
  document.querySelectorAll('#roomSeg button').forEach(function (b) { b.onclick = function () { C.roomSize = b.dataset.r; document.querySelectorAll('#roomSeg button').forEach(function (x) { x.classList.toggle('on', x === b); }); clearPreset(); schedule(); }; });

  // loudness
  var LT = [['Off', null], ['-14 YouTube', -14], ['-16 Podcast', -16], ['-23 Broadcast', -23]];
  LT.forEach(function (t, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t[0]; if (i === 0) b.className = 'on'; b.onclick = function () { P.loud.target = t[1]; [].forEach.call($('loudSeg').children, function (x) { x.classList.toggle('on', x === b); }); clearPreset(); schedule(); }; $('loudSeg').appendChild(b); });
  // eq presets and bands
  Object.keys(QDSP.EQ_PRESETS).concat(['custom']).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = k[0].toUpperCase() + k.slice(1); $('eqPreset').appendChild(o); });
  $('eqPreset').onchange = function () { var k = this.value; E.preset = k; if (QDSP.EQ_PRESETS[k]) { var p = QDSP.EQ_PRESETS[k]; E.low = p.low; E.warm = p.warm; E.clar = p.clar; E.air = p.air; E.sat = p.sat; } refreshKnobs(); clearPreset(); schedule(); };
  QDSP.BAND_F.forEach(function (f, i) {
    var d = document.createElement('div'); d.className = 'aud-band'; var inp = document.createElement('input'); inp.type = 'range'; inp.min = -12; inp.max = 12; inp.step = 0.5; inp.value = 0; inp.setAttribute('aria-label', f + ' Hz');
    var s = document.createElement('small'); s.textContent = f >= 1000 ? (f / 1000) + 'k' : f;
    inp.oninput = function () { E.bands[i] = +inp.value; clearPreset(); schedule(); }; inp.ondblclick = function () { inp.value = 0; E.bands[i] = 0; schedule(); };
    d.appendChild(inp); d.appendChild(s); $('bands').appendChild(d);
  });
  $('eqReset').onclick = function () { E.bands = E.bands.map(function () { return 0; }); [].forEach.call($('bands').querySelectorAll('input'), function (i) { i.value = 0; }); schedule(); };
  // chips
  var CHARS = [['none', 'None'], ['radio', 'Radio'], ['walkie', 'Walkie talkie'], ['megaphone', 'Megaphone'], ['vinyl', 'Vinyl'], ['lofi', 'Lo-fi'], ['robot', 'Robot'], ['underwater', 'Underwater'], ['nextroom', 'Next room'], ['faraway', 'Far away']];
  CHARS.forEach(function (c, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c[1]; b.dataset.k = c[0]; if (!i) b.className = 'on'; b.onclick = function () { F.char.type = c[0]; if (c[0] !== 'none' && F.char.amount === 0) F.char.amount = 70; [].forEach.call($('charChips').children, function (x) { x.classList.toggle('on', x === b); }); refreshKnobs(); clearPreset(); schedule(); }; $('charChips').appendChild(b); });
  [[-12, 'Giant'], [-5, 'Deeper'], [0, 'Normal'], [4, 'Higher'], [8, 'Chipmunk']].forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c[1]; b.onclick = function () { F.pitch.semis = c[0]; refreshKnobs(); clearPreset(); schedule(); }; $('pitchChips').appendChild(b); });
  [0, 3, 5, 8].forEach(function (v, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = v ? v + ' voices' : 'Off'; if (!i) b.className = 'on'; b.onclick = function () { F.choir.voices = v; [].forEach.call($('choirSeg').children, function (x) { x.classList.toggle('on', x === b); }); clearPreset(); schedule(); }; $('choirSeg').appendChild(b); });
  document.querySelectorAll('#tabs button').forEach(function (b) { b.onclick = function () { document.querySelectorAll('#tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b); }); ['basic', 'adv', 'fx'].forEach(function (t) { $('tab-' + t).hidden = t !== b.dataset.t; }); }; });

  // ---------- presets
  function deepSet(dst, src) { Object.keys(src).forEach(function (k) { if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k])) deepSet(dst[k], src[k]); else dst[k] = src[k]; }); }
  var PRESETS = [
    ['Original', {}],
    ['Quick clean', { clean: { noise: 55, echo: 0, room: 20, clicks: 40, deess: 20, leveler: 30 }, loud: { target: -16 } }],
    ['Podcast', { clean: { noise: 60, echo: 40, room: 35, clicks: 40, deess: 40, leveler: 55 }, eq: { preset: 'podcast' }, loud: { target: -16 } }],
    ['YouTube', { clean: { noise: 50, echo: 30, room: 30, clicks: 30, deess: 30, leveler: 45 }, eq: { preset: 'clear' }, loud: { target: -14 } }],
    ['Room fix', { clean: { noise: 40, echo: 80, room: 75, roomSize: 'large', clicks: 20, deess: 20, leveler: 30 }, eq: { preset: 'natural' }, loud: { target: -16 } }],
    ['Phone call', { clean: { noise: 70, echo: 30, room: 30, clicks: 20, deess: 20, leveler: 60 }, eq: { preset: 'clear' }, loud: { target: -16 } }],
    ['Radio voice', { clean: { noise: 50, room: 20, leveler: 40 }, eq: { preset: 'broadcast' }, fx: { char: { type: 'radio', amount: 60, signal: 50, stat: 10 } }, loud: { target: -16 } }]
  ];
  var presetBtns = [];
  function clearPreset() { presetBtns.forEach(function (b) { b.classList.remove('on'); }); }
  PRESETS.forEach(function (p, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'aud-pre'; b.textContent = p[0];
    b.onclick = function () {
      var fresh = JSON.parse(JSON.stringify(D)); deepSet(fresh, p[1]);
      ['clean', 'eq', 'fx', 'loud'].forEach(function (k) { P[k] = fresh[k]; }); C = P.clean; E = P.eq; F = P.fx;
      syncUI(); presetBtns.forEach(function (x) { x.classList.toggle('on', x === b); }); schedule(0);
    };
    $('presets').appendChild(b); presetBtns.push(b);
  });
  // knob getters close over C/E/F by variable, so re-bind through P each time
  function syncUI() {
    $('cleanOn').checked = C.on;
    [].forEach.call($('roomSeg').children, function (x) { x.classList.toggle('on', x.dataset.r === C.roomSize); });
    [].forEach.call($('loudSeg').children, function (x, i) { x.classList.toggle('on', LT[i][1] === P.loud.target); });
    $('eqPreset').value = E.preset in QDSP.EQ_PRESETS ? E.preset : 'custom';
    [].forEach.call($('bands').querySelectorAll('input'), function (inp, i) { inp.value = E.bands[i]; });
    [].forEach.call($('charChips').children, function (x) { x.classList.toggle('on', x.dataset.k === F.char.type); });
    [].forEach.call($('choirSeg').children, function (x, i) { x.classList.toggle('on', [0, 3, 5, 8][i] === F.choir.voices); });
    refreshKnobs();
  }
  presetBtns[0].classList.add('on');
  $('fxOff').onclick = function () { var f = JSON.parse(JSON.stringify(D.fx)); P.fx = f; F = P.fx; syncUI(); clearPreset(); schedule(0); };

  // ---------- export
  document.querySelectorAll('#fmtSeg button').forEach(function (b) { b.onclick = function () { st.fmt = b.dataset.f; document.querySelectorAll('#fmtSeg button').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
  function wavBlob(chs, sr) {
    var n = chs[0].length, nc = chs.length, buf = new ArrayBuffer(44 + n * nc * 2), v = new DataView(buf);
    function s(o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); }
    s(0, 'RIFF'); v.setUint32(4, 36 + n * nc * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, nc, true); v.setUint32(24, sr, true); v.setUint32(28, sr * nc * 2, true); v.setUint16(32, nc * 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, n * nc * 2, true);
    var o = 44; for (var i = 0; i < n; i++) for (var c = 0; c < nc; c++) { var x = Math.max(-1, Math.min(1, chs[c][i])); v.setInt16(o, x < 0 ? x * 32768 : x * 32767, true); o += 2; }
    return new Blob([buf], { type: 'audio/wav' });
  }
  function save(blob, ext) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (st.name || 'audio') + '-clean.' + ext; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); $('dlInfo').textContent = 'Saved ' + a.download + ' (' + (blob.size / 1048576).toFixed(1) + ' MB)'; track('audio_export'); }
  $('dl').onclick = function () {
    if (!st.proc) { $('dlInfo').textContent = 'Still processing, try again in a moment.'; return; }
    if (st.busy || st.dirty) { $('dlInfo').textContent = 'Applying your latest changes, try again in a moment.'; return; }
    if (st.fmt === 'wav') { save(wavBlob(st.proc, st.sr), 'wav'); return; }
    $('dlInfo').textContent = 'Encoding MP3...'; $('dl').disabled = true;
    var w = new Worker('/audio/mp3.worker.js'), cp = st.proc.map(function (c) { return new Float32Array(c); });
    w.onmessage = function (e) { if (e.data.type === 'progress') $('dlInfo').textContent = 'Encoding MP3 ' + Math.round(e.data.p * 100) + '%'; else { $('dl').disabled = false; save(new Blob(e.data.parts, { type: 'audio/mpeg' }), 'mp3'); w.terminate(); } };
    w.onerror = function () { $('dl').disabled = false; $('dlInfo').textContent = 'MP3 encoding failed. Use WAV instead.'; };
    w.postMessage({ channels: cp, sr: st.sr, kbps: 192 }, cp.map(function (c) { return c.buffer; }));
  };

  // ---------- input wiring
  $('file').onchange = $('file2').onchange = function () { decodeFile(this.files[0]); this.value = ''; };
  $('demo').onclick = demoSound;
  var app = $('app'), dc = 0;
  window.addEventListener('dragenter', function (e) { e.preventDefault(); dc++; app.classList.add('drag'); });
  window.addEventListener('dragleave', function () { dc = Math.max(0, dc - 1); if (!dc) app.classList.remove('drag'); });
  window.addEventListener('dragover', function (e) { e.preventDefault(); });
  window.addEventListener('drop', function (e) { e.preventDefault(); dc = 0; app.classList.remove('drag'); if (e.dataTransfer.files[0]) decodeFile(e.dataTransfer.files[0]); });
  document.addEventListener('keydown', function (e) { if (e.code === 'Space' && !/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement.tagName) && st.orig) { e.preventDefault(); st.playing ? pause() : play(); } });
  startWorker(); drawAll(); track('pageview');
  window.__qdAudio = { st: st, P: P };
})();
