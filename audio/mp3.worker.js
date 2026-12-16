/* MP3 encoding with lamejs (LGPL), run off the main thread. */
importScripts('lame.min.js');
self.onmessage = function (e) {
  var m = e.data, ch = m.channels, sr = m.sr, kbps = m.kbps || 192, n = ch[0].length;
  var enc = new lamejs.Mp3Encoder(ch.length, sr, kbps), out = [], block = 1152 * 20;
  var toI16 = function (f, a, b) { var o = new Int16Array(b - a); for (var i = a; i < b; i++) { var v = Math.max(-1, Math.min(1, f[i])); o[i - a] = v < 0 ? v * 32768 : v * 32767; } return o; };
  for (var s = 0; s < n; s += block) {
    var e2 = Math.min(n, s + block), l = toI16(ch[0], s, e2), buf = ch.length > 1 ? enc.encodeBuffer(l, toI16(ch[1], s, e2)) : enc.encodeBuffer(l);
    if (buf.length) out.push(new Uint8Array(buf));
    if ((s / block) % 8 === 0) self.postMessage({ type: 'progress', p: s / n });
  }
  var end = enc.flush(); if (end.length) out.push(new Uint8Array(end));
  self.postMessage({ type: 'done', parts: out });
};
