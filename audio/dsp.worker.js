/* Audio Studio processing worker. Keeps the original audio in memory so only parameters travel on every change. */
importScripts('dsp.js');
var orig = null, sr = 44100, flag = null;
self.onmessage = function (e) {
  var m = e.data;
  if (m.cmd === 'init') {
    orig = m.channels; sr = m.sr; flag = m.flag ? new Int32Array(m.flag) : null;
    self.postMessage({ type: 'ready', info: QDSP.analyze(orig, sr) });
  } else if (m.cmd === 'process') {
    var id = m.id, last = 0;
    var cancelled = function () { return flag ? Atomics.load(flag, 0) !== id : false; };
    try {
      var r = QDSP.processAudio(orig, sr, m.params, function (p) { var now = Date.now(); if (now - last > 120) { last = now; self.postMessage({ type: 'progress', id: id, p: p }); } }, cancelled);
      var bufs = r.channels.map(function (c) { return c.buffer; });
      self.postMessage({ type: 'done', id: id, channels: r.channels, info: r.info }, bufs);
    } catch (err) {
      if (err === 'cancelled') self.postMessage({ type: 'cancelled', id: id });
      else self.postMessage({ type: 'error', id: id, message: String(err && err.message || err) });
    }
  }
};
