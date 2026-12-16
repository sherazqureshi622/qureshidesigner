/* Qureshi Designer Audio Studio: audio processing engine.
 * Pure JavaScript, no dependencies. Runs in a Web Worker in the browser (and in Node for tests).
 * Everything happens on the user's device. */
(function (root) {
  'use strict';
  var PI = Math.PI;
  var db2lin = function (d) { return Math.pow(10, d / 20); };
  var lin2db = function (l) { return 20 * Math.log10(Math.max(l, 1e-12)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var num = function (v, d) { return typeof v === 'number' && isFinite(v) ? v : d; };

  // ------------------------------------------------------------------ FFT
  var fftCache = {};
  function getFFT(n) {
    if (fftCache[n]) return fftCache[n];
    var levels = Math.round(Math.log2(n));
    var rev = new Uint32Array(n);
    for (var i = 0; i < n; i++) { var r = 0; for (var b = 0; b < levels; b++) r |= ((i >> b) & 1) << (levels - 1 - b); rev[i] = r; }
    var cos = new Float64Array(n / 2), sin = new Float64Array(n / 2);
    for (var k = 0; k < n / 2; k++) { cos[k] = Math.cos(2 * PI * k / n); sin[k] = Math.sin(2 * PI * k / n); }
    var f = function (re, im, inverse) {
      var t, j, i2;
      for (i2 = 0; i2 < n; i2++) { j = rev[i2]; if (j > i2) { t = re[i2]; re[i2] = re[j]; re[j] = t; t = im[i2]; im[i2] = im[j]; im[j] = t; } }
      for (var size = 2; size <= n; size <<= 1) {
        var half = size >> 1, step = n / size;
        for (var s = 0; s < n; s += size) {
          for (var a = s, kk = 0; a < s + half; a++, kk += step) {
            var l = a + half, wr = cos[kk], wi = inverse ? sin[kk] : -sin[kk];
            var tr = re[l] * wr - im[l] * wi, ti = re[l] * wi + im[l] * wr;
            re[l] = re[a] - tr; im[l] = im[a] - ti; re[a] += tr; im[a] += ti;
          }
        }
      }
      if (inverse) for (i2 = 0; i2 < n; i2++) { re[i2] /= n; im[i2] /= n; }
    };
    fftCache[n] = f;
    return f;
  }

  // ------------------------------------------------------------------ biquads (RBJ cookbook)
  function biquad(type, f0, sr, Q, gainDb) {
    f0 = clamp(f0, 10, sr * 0.49);
    var w0 = 2 * PI * f0 / sr, cw = Math.cos(w0), sw = Math.sin(w0);
    Q = Q || 0.7071;
    var A = Math.pow(10, (gainDb || 0) / 40), alpha = sw / (2 * Q);
    var b0, b1, b2, a0, a1, a2;
    switch (type) {
      case 'lp': b0 = (1 - cw) / 2; b1 = 1 - cw; b2 = (1 - cw) / 2; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; break;
      case 'hp': b0 = (1 + cw) / 2; b1 = -(1 + cw); b2 = (1 + cw) / 2; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; break;
      case 'bp': b0 = alpha; b1 = 0; b2 = -alpha; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; break;
      case 'peak': b0 = 1 + alpha * A; b1 = -2 * cw; b2 = 1 - alpha * A; a0 = 1 + alpha / A; a1 = -2 * cw; a2 = 1 - alpha / A; break;
      case 'ls': {
        var sq = 2 * Math.sqrt(A) * alpha;
        b0 = A * ((A + 1) - (A - 1) * cw + sq); b1 = 2 * A * ((A - 1) - (A + 1) * cw); b2 = A * ((A + 1) - (A - 1) * cw - sq);
        a0 = (A + 1) + (A - 1) * cw + sq; a1 = -2 * ((A - 1) + (A + 1) * cw); a2 = (A + 1) + (A - 1) * cw - sq; break;
      }
      case 'hs': {
        var sq2 = 2 * Math.sqrt(A) * alpha;
        b0 = A * ((A + 1) + (A - 1) * cw + sq2); b1 = -2 * A * ((A - 1) + (A + 1) * cw); b2 = A * ((A + 1) + (A - 1) * cw - sq2);
        a0 = (A + 1) - (A - 1) * cw + sq2; a1 = 2 * ((A - 1) - (A + 1) * cw); a2 = (A + 1) - (A - 1) * cw - sq2; break;
      }
      default: b0 = 1; b1 = 0; b2 = 0; a0 = 1; a1 = 0; a2 = 0;
    }
    return { b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0 };
  }
  function runBiquad(x, c, out) {
    var n = x.length, y = out || new Float32Array(n), z1 = 0, z2 = 0;
    for (var i = 0; i < n; i++) {
      var v = x[i], o = c.b0 * v + z1;
      z1 = c.b1 * v - c.a1 * o + z2; z2 = c.b2 * v - c.a2 * o; y[i] = o;
    }
    return y;
  }
  function chain(x, list) { var y = x; for (var i = 0; i < list.length; i++) y = runBiquad(y, list[i], i === 0 ? null : y); return y; }

  // ------------------------------------------------------------------ helpers
  function copyOf(x) { return new Float32Array(x); }
  function mixTo(dst, src, g) { for (var i = 0, n = Math.min(dst.length, src.length); i < n; i++) dst[i] += src[i] * g; }
  function fracRead(buf, pos) {
    var i = Math.floor(pos), f = pos - i;
    var a = i >= 0 && i < buf.length ? buf[i] : 0, b = i + 1 >= 0 && i + 1 < buf.length ? buf[i + 1] : 0;
    return a + (b - a) * f;
  }
  function rms(x, a, b) { var s = 0; a = a || 0; b = b == null ? x.length : b; for (var i = a; i < b; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, b - a)); }
  function extend(x, extra) { if (extra <= 0) return x; var y = new Float32Array(x.length + extra); y.set(x); return y; }
  function lcg(seed) { var s = seed >>> 0 || 1; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }

  // ------------------------------------------------------------------ declick
  function declick(x, sr, sens) {
    var thr = 14 - 10 * sens, n = x.length, y = copyOf(x), env = 0.002, a = 1 - Math.exp(-1 / (0.005 * sr));
    var flag = new Uint8Array(n);
    for (var i = 2; i < n; i++) {
      var d = Math.abs(x[i] - 2 * x[i - 1] + x[i - 2]);
      if (d > thr * Math.max(env, 1e-4) && d > 0.02) flag[i - 1] = 1;
      env += a * (Math.min(d, 3 * env + 1e-5) - env);
    }
    var maxRun = Math.max(8, Math.round(0.002 * sr)), fixed = 0;
    for (var s = 0; s < n;) {
      if (!flag[s]) { s++; continue; }
      var e = s; while (e < n && flag[e]) e++;
      var s2 = Math.max(1, s - 1), e2 = Math.min(n - 2, e + 1);
      if (e2 - s2 <= maxRun) {
        var v0 = y[s2 - 1], v1 = y[e2 + 1], L = e2 - s2 + 2;
        for (var k = s2; k <= e2; k++) y[k] = v0 + (v1 - v0) * (k - s2 + 1) / L;
        fixed++;
      }
      s = e;
    }
    return { x: y, fixed: fixed };
  }

  // ------------------------------------------------------------------ echo detection (real cepstrum) and removal
  function detectEcho(chs, sr) {
    var dec = Math.max(1, Math.round(sr / 16000)), fs = sr / dec;
    var len = Math.floor(chs[0].length / dec), mono = new Float32Array(len);
    for (var c = 0; c < chs.length; c++) for (var i = 0; i < len; i++) { var s = 0; for (var k = 0; k < dec; k++) s += chs[c][i * dec + k]; mono[i] += s / dec / chs.length; }
    var N = 32768; if (len < N * 1.5) return null;
    var fft = getFFT(N), hop = N / 2, frames = [];
    for (var p = 0; p + N <= len; p += hop) frames.push([p, rms(mono, p, p + N)]);
    var sorted = frames.slice().sort(function (a, b) { return b[1] - a[1]; }), top = sorted.slice(0, Math.min(48, Math.ceil(sorted.length * 0.6)));
    if (!top.length || top[0][1] < 1e-4) return null;
    var avg = new Float64Array(N), re = new Float64Array(N), im = new Float64Array(N), cnt = 0;
    for (var f = 0; f < top.length; f++) {
      var st = top[f][0];
      for (var j = 0; j < N; j++) { re[j] = mono[st + j] * (0.5 - 0.5 * Math.cos(2 * PI * j / N)); im[j] = 0; }
      fft(re, im, false);
      var meanMag = 0; for (var j2 = 0; j2 < N; j2++) meanMag += Math.sqrt(re[j2] * re[j2] + im[j2] * im[j2]); meanMag = meanMag / N + 1e-12;
      for (var j3 = 0; j3 < N; j3++) { re[j3] = Math.log(Math.sqrt(re[j3] * re[j3] + im[j3] * im[j3]) + 1e-3 * meanMag); im[j3] = 0; }
      fft(re, im, true);
      for (var j4 = 0; j4 < N; j4++) avg[j4] += re[j4]; cnt++;
    }
    for (var q = 0; q < N; q++) avg[q] /= cnt;
    var lo = Math.round(0.06 * fs), hi = Math.min(N / 2 - 2, Math.round(0.7 * fs)), best = 0, bi = -1, sum = 0, m = 0;
    for (var t = lo; t <= hi; t++) { var v = avg[t]; sum += Math.abs(v); m++; if (v > best) { best = v; bi = t; } }
    if (bi < 0) return null;
    var mean = sum / m, g = 2 * best;
    if (g < 0.14 || best < 4 * mean) return null;
    var c2 = 2 * bi < N / 2 ? avg[2 * bi] : 0;
    return { tau: bi * dec / sr, tauSamples: Math.round(bi * dec), g: Math.min(0.9, g), feedback: c2 > 0.3 * best * best, strength: best / mean, _c1: best, _c2: c2 };
  }
  function removeEcho(x, echo, amount) {
    var g = Math.min(0.9, echo.g * amount), d = echo.tauSamples, n = x.length, y = new Float32Array(n);
    if (echo.feedback) { for (var i = 0; i < n; i++) y[i] = x[i] - (i >= d ? g * x[i - d] : 0); }
    else { for (var j = 0; j < n; j++) y[j] = x[j] - (j >= d ? g * y[j - d] : 0); }
    return y;
  }

  // ------------------------------------------------------------------ spectral noise + reverb reduction (STFT, Wiener/subtractive gains)
  function spectralClean(x, sr, o, prog, cancelled) {
    var N = 2048, H = 1024, K = N / 2 + 1, fft = getFFT(N), len = x.length;
    var win = new Float64Array(N); for (var i = 0; i < N; i++) win[i] = Math.sin(PI * (i + 0.5) / N);
    var nFrames = Math.ceil(len / H) + 1;
    var re = new Float64Array(N), im = new Float64Array(N);
    var getFrame = function (f) { var s = f * H - H; for (var j = 0; j < N; j++) { var idx = s + j; re[j] = (idx >= 0 && idx < len ? x[idx] : 0) * win[j]; im[j] = 0; } };
    // noise profile from the quietest frames
    var noise = new Float64Array(K), haveNoise = false;
    if (o.noise > 0) {
      var en = new Float64Array(nFrames);
      for (var f = 0; f < nFrames; f++) { var s0 = f * H - H, e = 0; for (var j2 = 0; j2 < N; j2 += 4) { var idx = s0 + j2; if (idx >= 0 && idx < len) e += x[idx] * x[idx]; } en[f] = e; }
      var sortedE = Array.prototype.slice.call(en).sort(function (a, b) { return a - b; });
      var pct = sortedE[Math.floor(sortedE.length * 0.12)] || 0;
      var pick = []; for (var f2 = 0; f2 < nFrames; f2++) if (en[f2] <= pct && en[f2] > 0) pick.push(f2);
      if (pick.length > 300) { var stp = pick.length / 300, p2 = []; for (var u = 0; u < 300; u++) p2.push(pick[Math.floor(u * stp)]); pick = p2; }
      for (var pi = 0; pi < pick.length; pi++) {
        getFrame(pick[pi]); fft(re, im, false);
        for (var k = 0; k < K; k++) noise[k] += re[k] * re[k] + im[k] * im[k];
      }
      if (pick.length) { for (var k2 = 0; k2 < K; k2++) noise[k2] /= pick.length; haveNoise = true; }
      // smooth the profile across frequency
      var sm = new Float64Array(K); for (var k3 = 0; k3 < K; k3++) { var a = 0, c = 0; for (var d = -4; d <= 4; d++) { var kk = k3 + d; if (kk >= 0 && kk < K) { a += noise[kk]; c++; } } sm[k3] = a / c; }
      noise = sm;
    }
    var alpha = 1 + 2.4 * o.noise, gmin = Math.max(db2lin(-(8 + 30 * o.noise)), o.floor);
    var D = Math.max(1, Math.round(0.05 * sr / H)), lateGain = Math.exp(-2 * (3 * Math.LN10 / o.t60) * D * H / sr), gam = o.room * 2.2, dd = 0.96;
    var hist = []; for (var h = 0; h <= D; h++) hist.push(new Float64Array(K));
    var prevG = new Float64Array(K).fill(1), G = new Float64Array(K), P = new Float64Array(K), prevClean = new Float64Array(K), out = new Float32Array(len);
    for (var f3 = 0; f3 < nFrames; f3++) {
      if ((f3 & 31) === 0) { if (cancelled && cancelled()) return null; if (prog) prog(f3 / nFrames); }
      getFrame(f3); fft(re, im, false);
      var old = hist[(f3 + 1) % (D + 1)]; // cleaned power from D frames ago (late reverb source)
      for (var k4 = 0; k4 < K; k4++) {
        var pw = re[k4] * re[k4] + im[k4] * im[k4]; P[k4] = pw;
        var lam = (haveNoise ? noise[k4] : 0) + gam * lateGain * old[k4] + 1e-14;
        // decision-directed a-priori SNR (Ephraim-Malah) then a Wiener gain: far less "musical noise" than plain subtraction
        var post = pw / lam, xi = (dd * prevClean[k4] / lam + (1 - dd) * Math.max(post - 1, 0)) / alpha;
        G[k4] = Math.max(gmin, xi / (1 + xi));
      }
      for (var k5 = 0; k5 < K; k5++) { var sg = (G[Math.max(0, k5 - 1)] + 2 * G[k5] + G[Math.min(K - 1, k5 + 1)]) / 4; var rel = prevG[k5] * 0.7; if (sg < rel) sg = rel; prevG[k5] = sg; G[k5] = sg; }
      var cur = hist[f3 % (D + 1)];
      for (var k6 = 0; k6 < K; k6++) { re[k6] *= G[k6]; im[k6] *= G[k6]; cur[k6] = P[k6] * G[k6] * G[k6]; prevClean[k6] = cur[k6]; if (k6 > 0 && k6 < K - 1) { re[N - k6] = re[k6]; im[N - k6] = -im[k6]; } }
      fft(re, im, true);
      var s1 = f3 * H - H;
      for (var j3 = 0; j3 < N; j3++) { var id = s1 + j3; if (id >= 0 && id < len) out[id] += re[j3] * win[j3]; }
    }
    return out;
  }

  // ------------------------------------------------------------------ dynamics
  function deess(x, sr, amount) {
    var band = chain(x, [biquad('hp', 5000, sr, 0.8), biquad('lp', 9500, sr, 0.8)]);
    var n = x.length, y = new Float32Array(n), ea = 1 - Math.exp(-1 / (0.001 * sr)), er = 1 - Math.exp(-1 / (0.04 * sr)), eb = 0, ex = 0, g = 1;
    var thr = 0.55 - 0.3 * amount, minG = 1 - 0.75 * amount;
    for (var i = 0; i < n; i++) {
      var bb = Math.abs(band[i]), xx = Math.abs(x[i]);
      eb += (bb > eb ? ea : er) * (bb - eb); ex += (xx > ex ? ea : er) * (xx - ex);
      var ratio = ex > 1e-4 ? eb / ex : 0, tg = ratio > thr ? clamp(thr / ratio, minG, 1) : 1;
      g += (tg < g ? 0.35 : 0.01) * (tg - g);
      y[i] = x[i] - band[i] * (1 - g);
    }
    return y;
  }
  function leveler(x, sr, amount) {
    var n = x.length, y = new Float32Array(n), a = 1 - Math.exp(-1 / (0.03 * sr)), env = 0, g = 1, target = db2lin(-20), gateLin = db2lin(-52);
    var att = 1 - Math.exp(-1 / (0.03 * sr)), rel = 1 - Math.exp(-1 / (0.4 * sr)), maxUp = db2lin(14 * amount), maxDown = db2lin(-8 * amount);
    for (var i = 0; i < n; i++) {
      env += a * (x[i] * x[i] - env);
      var r = Math.sqrt(env), tg;
      if (r < gateLin) tg = g; else tg = clamp(Math.pow(target / r, amount), maxDown, maxUp);
      g += (tg < g ? att : rel) * (tg - g);
      y[i] = x[i] * g;
    }
    return y;
  }
  function limiter(chs, sr, ceilDb) {
    var n = chs[0].length, ceil = db2lin(ceilDb), L = Math.max(2, Math.round(0.005 * sr)), req = new Float32Array(n), anyOver = false;
    for (var i = 0; i < n; i++) { var m = 0; for (var c = 0; c < chs.length; c++) { var v = Math.abs(chs[c][i]); if (v > m) m = v; } if (m > ceil) { req[i] = ceil / m; anyOver = true; } else req[i] = 1; }
    if (!anyOver) return chs;
    // sliding minimum over +-L (monotone deque), then moving average of the same width
    var mn = new Float32Array(n), dq = new Int32Array(n), h = 0, t = 0;
    for (var j = 0, k = 0; j < n + L; j++) {
      if (j < n) { while (t > h && req[dq[t - 1]] >= req[j]) t--; dq[t++] = j; }
      var center = j - L; if (center < 0) continue;
      while (dq[h] < center - L) h++;
      mn[center] = req[dq[h]];
    }
    var pre = new Float64Array(n + 1); for (var pi = 0; pi < n; pi++) pre[pi + 1] = pre[pi] + mn[pi];
    var gain = new Float32Array(n);
    for (var s = 0; s < n; s++) { var lo = Math.max(0, s - L), hi = Math.min(n, s + L + 1); gain[s] = Math.min(mn[s], (pre[hi] - pre[lo]) / (hi - lo)); }
    return chs.map(function (ch) { var o = new Float32Array(n); for (var i2 = 0; i2 < n; i2++) o[i2] = ch[i2] * gain[i2]; return o; });
  }

  // ------------------------------------------------------------------ loudness (ITU-R BS.1770 / EBU R128)
  function kWeight(x, sr) {
    var f0 = 1681.9744509555319, G = 3.999843853973347, Q = 0.7071752369554196, K = Math.tan(PI * f0 / sr), Vh = Math.pow(10, G / 20), Vb = Math.pow(Vh, 0.4996667741545416);
    var a0 = 1 + K / Q + K * K;
    var s = { b0: (Vh + Vb * K / Q + K * K) / a0, b1: 2 * (K * K - Vh) / a0, b2: (Vh - Vb * K / Q + K * K) / a0, a1: 2 * (K * K - 1) / a0, a2: (1 - K / Q + K * K) / a0 };
    var f1 = 38.13547087613982, Q1 = 0.5003270373253953, K1 = Math.tan(PI * f1 / sr), a01 = 1 + K1 / Q1 + K1 * K1;
    var h = { b0: 1, b1: -2, b2: 1, a1: 2 * (K1 * K1 - 1) / a01, a2: (1 - K1 / Q1 + K1 * K1) / a01 };
    return runBiquad(runBiquad(x, s), h);
  }
  function loudness(chs, sr) {
    var n = chs[0].length, blk = Math.round(0.4 * sr), hop = Math.round(0.1 * sr);
    if (n < blk) return -70;
    var kw = chs.map(function (c) { return kWeight(c, sr); }), z = [];
    for (var s = 0; s + blk <= n; s += hop) { var sum = 0; for (var c = 0; c < kw.length; c++) { var e = 0, ch = kw[c]; for (var i = s; i < s + blk; i++) e += ch[i] * ch[i]; sum += e / blk; } z.push(sum); }
    var lk = function (m) { return -0.691 + 10 * Math.log10(Math.max(m, 1e-12)); };
    var g1 = z.filter(function (m) { return lk(m) > -70; }); if (!g1.length) return -70;
    var avg = g1.reduce(function (a, b) { return a + b; }, 0) / g1.length, rel = lk(avg) - 10;
    var g2 = g1.filter(function (m) { return lk(m) > rel; }); if (!g2.length) return lk(avg);
    return lk(g2.reduce(function (a, b) { return a + b; }, 0) / g2.length);
  }
  function peakOf(chs) { var p = 0; for (var c = 0; c < chs.length; c++) for (var i = 0; i < chs[c].length; i++) { var v = Math.abs(chs[c][i]); if (v > p) p = v; } return p; }

  // ------------------------------------------------------------------ EQ
  var EQ_PRESETS = {
    flat: { low: 0, warm: 0, clar: 0, air: 0, sat: 0 },
    natural: { low: 30, warm: 0, clar: 1.5, air: 1, sat: 0 },
    warm: { low: 25, warm: 3, clar: 0.5, air: 0, sat: 15 },
    broadcast: { low: 40, warm: 2.5, clar: 3, air: 2, sat: 10 },
    podcast: { low: 45, warm: 1.5, clar: 2.5, air: 1.5, sat: 5 },
    bright: { low: 30, warm: -0.5, clar: 3.5, air: 3, sat: 0 },
    deep: { low: 20, warm: 4, clar: 0, air: -1, sat: 10 },
    clear: { low: 55, warm: -1, clar: 4, air: 1, sat: 0 },
    smooth: { low: 30, warm: 1, clar: -1, air: -1.5, sat: 0 }
  };
  var BAND_F = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
  function applyEQ(x, sr, e) {
    var list = [];
    if (e.low > 0) list.push(biquad('hp', 20 + e.low * 2.2, sr, 0.7071));
    if (Math.abs(e.warm) > 0.05) list.push(biquad('ls', 200, sr, 0.7, e.warm));
    if (Math.abs(e.clar) > 0.05) list.push(biquad('peak', 3200, sr, 0.9, e.clar));
    if (Math.abs(e.air) > 0.05) list.push(biquad('hs', 10000, sr, 0.7, e.air));
    for (var i = 0; i < 10; i++) { var g = (e.bands && e.bands[i]) || 0; if (Math.abs(g) > 0.05) { var f = BAND_F[i]; list.push(f >= 16000 ? biquad('hs', f, sr, 0.7, g) : f <= 31 ? biquad('ls', f, sr, 0.7, g) : biquad('peak', f, sr, 1.4, g)); } }
    var y = list.length ? chain(copyOf(x), list) : x;
    if (e.sat > 0) {
      var s = e.sat / 100, drive = 1 + 5 * s, nrm = Math.tanh(drive), out = new Float32Array(y.length);
      for (var j = 0; j < y.length; j++) out[j] = y[j] * (1 - 0.6 * s) + (Math.tanh(drive * y[j]) / nrm) * 0.6 * s;
      y = out;
    }
    return y;
  }

  // ------------------------------------------------------------------ pitch (resample + WSOLA time-stretch)
  function resample(x, rate) {
    var n = Math.floor((x.length - 1) / rate) + 1, y = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var p = i * rate, i0 = Math.floor(p), f = p - i0, a = x[i0 - 1 >= 0 ? i0 - 1 : 0], b = x[i0], c = x[Math.min(x.length - 1, i0 + 1)], d = x[Math.min(x.length - 1, i0 + 2)];
      y[i] = b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
    }
    return y;
  }
  function wsola(x, stretch, sr, cancelled) {
    var N = sr >= 40000 ? 2048 : 1024, Hs = N / 2, Ha = Hs / stretch, delta = N / 4, outLen = Math.round(x.length * stretch);
    var y = new Float32Array(outLen + N), wsum = new Float32Array(outLen + N), win = new Float32Array(N);
    for (var i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * PI * (i + 0.5) / N);
    var prev = 0, frames = Math.ceil(outLen / Hs) + 1, step = 4, cmp = N / 2;
    for (var m = 0; m < frames; m++) {
      if ((m & 63) === 0 && cancelled && cancelled()) return null;
      var nominal = Math.round(m * Ha), best = nominal;
      if (m > 0) {
        var ref = prev + Hs, bestC = -1e18;
        for (var d = -delta; d <= delta; d += 2) {
          var cand = nominal + d; if (cand < 0 || cand + N >= x.length) continue;
          var cc = 0, e1 = 1e-9;
          for (var k = 0; k < cmp; k += step) { var r = ref + k < x.length ? x[ref + k] : 0, v = x[cand + k]; cc += r * v; e1 += v * v; }
          var sc = cc / Math.sqrt(e1); if (sc > bestC) { bestC = sc; best = cand; }
        }
      } else best = 0;
      var o = m * Hs;
      for (var j = 0; j < N; j++) { var xi = best + j; if (xi < x.length && o + j < y.length) { y[o + j] += x[xi] * win[j]; wsum[o + j] += win[j]; } }
      prev = best;
    }
    var res = new Float32Array(outLen);
    for (var q = 0; q < outLen; q++) res[q] = wsum[q] > 1e-4 ? y[q] / wsum[q] : 0;
    return res;
  }
  function pitchShift(x, semis, sr, cancelled) {
    if (Math.abs(semis) < 0.02) return x;
    var r = Math.pow(2, semis / 12), src = x;
    if (r > 1) src = chain(copyOf(x), [biquad('lp', 0.45 * sr / r, sr, 0.7071), biquad('lp', 0.45 * sr / r, sr, 0.7071)]);
    var fast = resample(src, r), out = wsola(fast, r, sr, cancelled);
    if (!out) return null;
    var y = new Float32Array(x.length); y.set(out.subarray(0, Math.min(out.length, y.length)));
    return y;
  }

  // ------------------------------------------------------------------ reverb / delay / modulation
  function reverb(x, sr, wet, size) {
    var base = [0.0297, 0.0371, 0.0411, 0.0437], fb = 0.7 + 0.2 * size, n = x.length, acc = new Float32Array(n);
    for (var c = 0; c < base.length; c++) {
      var d = Math.round(base[c] * (1 + size * 1.2) * sr), buf = new Float32Array(d), p = 0, lp = 0;
      for (var i = 0; i < n; i++) { var o = buf[p]; lp += 0.45 * (o - lp); buf[p] = x[i] + fb * lp; p = (p + 1) % d; acc[i] += o * 0.35; }
    }
    var ap = [[0.005, 0.5], [0.0017, 0.5]], y = acc;
    for (var a = 0; a < ap.length; a++) {
      var da = Math.round(ap[a][0] * sr), g = ap[a][1], bf = new Float32Array(da), q = 0, out = new Float32Array(n);
      for (var j = 0; j < n; j++) { var bo = bf[q], v = y[j] - g * bo; bf[q] = v; out[j] = bo + g * v; q = (q + 1) % da; }
      y = out;
    }
    var res = new Float32Array(n); for (var k = 0; k < n; k++) res[k] = x[k] * (1 - wet * 0.5) + y[k] * wet * 1.3;
    return res;
  }
  function feedbackDelay(x, sr, timeS, fb, amount, tailS) {
    var d = Math.max(1, Math.round(timeS * sr)), n = x.length, total = n + Math.round(tailS * sr), y = new Float32Array(total), wet = new Float32Array(total), lp = 0;
    for (var i = 0; i < total; i++) {
      var inp = i < n ? x[i] : 0, w = i >= d ? wet[i - d] : 0;
      lp += 0.6 * (w - lp);
      wet[i] = inp + fb * lp;
      y[i] = (i < n ? x[i] : 0) + amount * (i >= d ? wet[i - d] : 0);
    }
    return y;
  }
  function chorusVoice(x, sr, delayMs, depthMs, rate, phase) {
    var n = x.length, y = new Float32Array(n), d0 = delayMs * sr / 1000, dep = depthMs * sr / 1000;
    for (var i = 0; i < n; i++) { var pos = i - (d0 + dep * Math.sin(2 * PI * rate * i / sr + phase)); y[i] = fracRead(x, pos); }
    return y;
  }

  // ------------------------------------------------------------------ character effects (applied on each channel)
  function character(x, sr, type, amount, sig, stat) {
    var n = x.length, y, rnd = lcg(7);
    var noiseAmt = stat * 0.08;
    switch (type) {
      case 'radio': y = chain(copyOf(x), [biquad('hp', 400, sr, 0.8), biquad('lp', 3400, sr, 0.8)]); for (var i = 0; i < n; i++) y[i] = Math.tanh(2.2 * y[i]) * 0.8 + noiseAmt * (rnd() * 2 - 1); break;
      case 'walkie': {
        y = chain(copyOf(x), [biquad('hp', 500, sr, 0.9), biquad('lp', 2800, sr, 0.9)]);
        var hold = Math.max(1, Math.round(sr / 8000)), last = 0;
        for (var j = 0; j < n; j++) { if (j % hold === 0) last = Math.round(y[j] * 24) / 24; y[j] = Math.tanh(3 * last) * 0.75 + noiseAmt * 1.5 * (rnd() * 2 - 1); }
        var burst = Math.round(0.08 * sr); for (var b = 0; b < burst && b < n; b++) y[b] += (1 - b / burst) * 0.18 * (0.3 + stat) * (rnd() * 2 - 1);
        break;
      }
      case 'megaphone': y = chain(copyOf(x), [biquad('hp', 500, sr, 0.9), biquad('lp', 3200, sr, 0.9), biquad('peak', 1500, sr, 2, 6)]); for (var k = 0; k < n; k++) y[k] = clamp(y[k] * 3.5, -0.7, 0.7); y = feedbackDelay(y, sr, 0.011, 0.45, 0.5, 0).subarray(0, n); break;
      case 'vinyl': {
        y = chain(copyOf(x), [biquad('lp', 8500, sr, 0.7), biquad('hp', 45, sr, 0.7)]);
        for (var v = 0; v < n; v++) { var r = rnd(); y[v] += noiseAmt * 0.25 * (rnd() * 2 - 1) + (r > 0.9996 ? (rnd() * 2 - 1) * (0.2 + stat * 0.6) : 0); }
        y = chorusVoice(y, sr, 3, 0.4, 0.8, 0); break;
      }
      case 'lofi': { y = new Float32Array(n); var h2 = Math.max(1, Math.round(sr / 7000)), l2 = 0; for (var q = 0; q < n; q++) { if (q % h2 === 0) l2 = Math.round(x[q] * 60) / 60; y[q] = l2; } y = chain(y, [biquad('lp', 3000, sr, 0.8)]); for (var w2 = 0; w2 < n; w2++) y[w2] += noiseAmt * 0.6 * (rnd() * 2 - 1); break; }
      case 'robot': { y = new Float32Array(n); for (var t = 0; t < n; t++) y[t] = x[t] * (0.35 + 0.65 * Math.sin(2 * PI * 55 * t / sr)); y = feedbackDelay(y, sr, 0.006, 0.6, 0.6, 0).subarray(0, n); break; }
      case 'underwater': y = chain(copyOf(x), [biquad('lp', 650, sr, 1.1), biquad('peak', 450, sr, 2, 6)]); y = chorusVoice(y, sr, 9, 4, 0.35, 0); for (var u = 0; u < n; u++) y[u] *= 1.6; break;
      case 'nextroom': y = chain(copyOf(x), [biquad('lp', 950, sr, 0.8), biquad('hp', 100, sr, 0.7)]); y = reverb(y, sr, 0.45, 0.2); for (var z = 0; z < n; z++) y[z] *= 0.7; break;
      case 'faraway': y = chain(copyOf(x), [biquad('lp', 2200, sr, 0.8), biquad('hp', 150, sr, 0.7)]); y = reverb(y, sr, 0.8, 0.7); for (var f = 0; f < n; f++) y[f] *= 0.45; break;
      default: return x;
    }
    var out = new Float32Array(n), wet = amount, lvl = db2lin((sig - 0.5) * 12);
    for (var i2 = 0; i2 < n; i2++) out[i2] = x[i2] * (1 - wet) + (y[i2] || 0) * wet * lvl;
    return out;
  }

  // ------------------------------------------------------------------ main pipeline
  function defaults() {
    return {
      clean: { on: true, noise: 0, echo: 0, room: 0, roomSize: 'small', clicks: 0, deess: 0, leveler: 0, roomTone: 25 },
      eq: { preset: 'flat', low: 0, warm: 0, clar: 0, air: 0, sat: 0, bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      fx: {
        delay: { amount: 0, time: 300, repeats: 40 },
        char: { type: 'none', amount: 0, signal: 50, stat: 0 },
        choir: { voices: 0, amount: 50, spread: 60, mod: 40 },
        width: { amount: 0 },
        ending: { fadeIn: 0, fadeOut: 0, echoTail: 0 },
        pitch: { semis: 0 }
      },
      loud: { target: null }
    };
  }
  function merge(a, b) { var o = Array.isArray(a) ? a.slice() : {}; for (var k in a) o[k] = a[k]; for (var k2 in b) { if (b[k2] && typeof b[k2] === 'object' && !Array.isArray(b[k2]) && a[k2] && typeof a[k2] === 'object') o[k2] = merge(a[k2], b[k2]); else o[k2] = b[k2]; } return o; }

  function processAudio(input, sr, params, prog, cancelled) {
    var P = merge(defaults(), params || {}), info = { echo: null, declicked: 0 };
    var chs = input.map(copyOf), steps = 0, done = 0;
    var cl = P.clean, eq = P.eq, fx = P.fx;
    var active = {
      clicks: cl.on && cl.clicks > 0, spectral: cl.on && (cl.noise > 0 || cl.room > 0 || cl.echo > 0), echo: cl.on && cl.echo > 0, deess: cl.on && cl.deess > 0, level: cl.on && cl.leveler > 0,
      eq: eq.low > 0 || Math.abs(eq.warm) > 0.05 || Math.abs(eq.clar) > 0.05 || Math.abs(eq.air) > 0.05 || eq.sat > 0 || (eq.bands || []).some(function (g) { return Math.abs(g) > 0.05; }),
      pitch: Math.abs(fx.pitch.semis) >= 0.02, char: fx.char.type !== 'none' && fx.char.amount > 0, choir: fx.choir.voices > 0 && fx.choir.amount > 0,
      delay: fx.delay.amount > 0, width: fx.width.amount > 0, ending: fx.ending.fadeIn > 0 || fx.ending.fadeOut > 0 || fx.ending.echoTail > 0
    };
    for (var key in active) if (active[key]) steps++;
    var tick = function (frac) { if (prog) prog((done + (frac || 0)) / Math.max(1, steps + 1)); };
    var step = function (name, fn) { if (cancelled && cancelled()) throw 'cancelled'; var r = fn(); done++; tick(0); return r; };
    var each = function (fn) { chs = chs.map(fn); };

    if (active.clicks) step('clicks', function () { each(function (c) { var r = declick(c, sr, cl.clicks / 100); info.declicked += r.fixed; return r.x; }); });
    if (active.echo) step('echo', function () {
      var e = detectEcho(chs, sr); info.echo = e ? { ms: Math.round(e.tau * 1000), strength: +e.g.toFixed(2), type: e.feedback ? 'repeating' : 'single' } : null;
      if (e) each(function (c) { return removeEcho(c, e, cl.echo / 100); });
    });
    if (active.spectral) {
      var t60 = cl.roomSize === 'large' ? 1.0 : cl.roomSize === 'medium' ? 0.6 : 0.35;
      var o = { noise: cl.noise / 100, room: Math.max(cl.room, cl.echo * 0.7) / 100, t60: t60, floor: db2lin(-(40 - 34 * cl.roomTone / 100)) };
      step('spectral', function () {
        var base = done;
        each(function (c, ci) {
          var r = spectralClean(c, sr, o, function (f) { tick((ci + f) / chs.length); }, cancelled);
          if (!r) throw 'cancelled';
          return r;
        });
      });
    }
    if (active.deess) step('deess', function () { each(function (c) { return deess(c, sr, cl.deess / 100); }); });
    if (active.eq) step('eq', function () { each(function (c) { return applyEQ(c, sr, eq); }); });
    if (active.level) step('level', function () { each(function (c) { return leveler(c, sr, cl.leveler / 100); }); });
    if (active.pitch) step('pitch', function () { each(function (c) { var r = pitchShift(c, fx.pitch.semis, sr, cancelled); if (!r) throw 'cancelled'; return r; }); });
    if (active.char) step('char', function () { each(function (c) { return character(c, sr, fx.char.type, fx.char.amount / 100, fx.char.signal / 100, fx.char.stat / 100); }); });
    if (active.choir) step('choir', function () {
      var V = fx.choir.voices, amt = fx.choir.amount / 100, spread = fx.choir.spread / 100, mod = fx.choir.mod / 100;
      var mono = chs.length === 1 ? chs[0] : (function () { var m = new Float32Array(chs[0].length); for (var c = 0; c < chs.length; c++) mixTo(m, chs[c], 1 / chs.length); return m; })();
      var L = new Float32Array(mono.length), R = new Float32Array(mono.length), rnd = lcg(11);
      for (var v = 0; v < V; v++) {
        var voice = chorusVoice(mono, sr, 14 + v * (28 / V) + rnd() * 6, 1 + 4 * mod, 0.25 + rnd() * 0.9, rnd() * 6.28);
        var pan = V === 1 ? 0 : (v / (V - 1)) * 2 - 1, pl = Math.cos((pan * spread + 1) * PI / 4), pr = Math.sin((pan * spread + 1) * PI / 4), g = amt * 1.2 / Math.sqrt(V);
        mixTo(L, voice, g * pl * 1.4); mixTo(R, voice, g * pr * 1.4);
      }
      var dry = 1 - amt * 0.35;
      if (chs.length === 1) { mixTo(L, mono, dry); mixTo(R, mono, dry); chs = [L, R]; }
      else { mixTo(L, chs[0], dry); mixTo(R, chs[1], dry); chs = [L, R]; }
    });
    if (active.delay) step('delay', function () {
      var tms = clamp(fx.delay.time, 40, 1000) / 1000, fb = Math.min(0.88, fx.delay.repeats / 100 * 0.88), reps = fb > 0.01 ? Math.min(14, Math.log(0.02) / Math.log(fb)) : 1;
      var tail = Math.min(4, tms * (reps + 0.5));
      each(function (c) { return feedbackDelay(c, sr, tms, fb, fx.delay.amount / 100, tail); });
      var maxLen = 0; chs.forEach(function (c) { maxLen = Math.max(maxLen, c.length); }); chs = chs.map(function (c) { return extend(c, maxLen - c.length); });
    });
    if (active.width) step('width', function () {
      var amt = fx.width.amount / 100;
      if (chs.length === 1) {
        var d = Math.round((0.006 + 0.024 * amt) * sr), x = chs[0], R = new Float32Array(x.length);
        for (var i = 0; i < x.length; i++) R[i] = (1 - amt) * x[i] + amt * (i >= d ? x[i - d] : 0);
        chs = [copyOf(x), R];
      } else {
        var l = chs[0], r = chs[1], L2 = new Float32Array(l.length), R2 = new Float32Array(l.length);
        for (var n2 = 0; n2 < l.length; n2++) { var mid = (l[n2] + r[n2]) / 2, side = (l[n2] - r[n2]) / 2 * (1 + amt * 1.8); L2[n2] = mid + side; R2[n2] = mid - side; }
        chs = [L2, R2];
      }
    });
    if (active.ending) step('ending', function () {
      var e = fx.ending, extra = e.echoTail > 0 ? Math.round((0.6 + 2.4 * e.echoTail / 100) * sr) : 0;
      chs = chs.map(function (c) {
        var n = c.length, y = extend(c, extra);
        if (extra) {
          var seg = Math.round(0.3 * sr), g = 0.55 * (0.5 + e.echoTail / 200);
          for (var rep = 1; rep < 8; rep++) {
            var gain = Math.pow(g, rep);
            for (var i = 0; i < seg; i++) { var si = n - seg + i, di = n + (rep - 1) * seg + i; if (si >= 0 && di < y.length) y[di] += c[si] * gain * (0.5 - 0.5 * Math.cos(PI * i / seg)); }
          }
        }
        var fi = Math.round(e.fadeIn * sr), fo = Math.round(e.fadeOut * sr), total = y.length;
        for (var a = 0; a < fi && a < total; a++) y[a] *= 0.5 - 0.5 * Math.cos(PI * a / fi);
        for (var b = 0; b < fo && b < total; b++) y[total - 1 - b] *= 0.5 - 0.5 * Math.cos(PI * b / fo);
        return y;
      });
    });
    // loudness and safety limiter always last
    var target = P.loud.target;
    var before = loudness(chs, sr);
    if (typeof target === 'number' && before > -69) {
      var gain = db2lin(target - before);
      chs = chs.map(function (c) { var y = new Float32Array(c.length); for (var i = 0; i < c.length; i++) y[i] = c[i] * gain; return y; });
    }
    chs = limiter(chs, sr, -1);
    if (prog) prog(1);
    info.lufs = loudness(chs, sr); info.peakDb = lin2db(peakOf(chs));
    return { channels: chs, info: info };
  }
  function analyze(input, sr) { return { lufs: loudness(input, sr), peakDb: lin2db(peakOf(input)) }; }

  var api = { processAudio: processAudio, analyze: analyze, defaults: defaults, EQ_PRESETS: EQ_PRESETS, BAND_F: BAND_F, loudness: loudness, detectEcho: detectEcho, spectralClean: spectralClean, getFFT: getFFT, pitchShift: pitchShift, lin2db: lin2db };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QDSP = api;
})(typeof self !== 'undefined' ? self : globalThis);
