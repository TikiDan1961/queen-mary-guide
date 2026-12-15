// Sound for the whole guide.
// The home page (index.html) opens the other screens inside itself, so one audio output carries on across
// them: the deck map bell rings out, and the ambiance carries on from the 3D ship to the deck maps. A screen opened
// on its own (from a sign's QR code, say) does the same job for itself.
(function () {
  var host = null;
  try { if (window.parent !== window) { host = window.parent.QMSound || null; } } catch (e) { }
  if (host) {                                    // this screen is inside the home page: hand everything to it
    window.QMSound = {
      get: host.get, bell: host.bell, menu: host.menu,
      roomOpen: host.roomOpen, roomClose: host.roomClose,
      leave: function (url, wait) { setTimeout(function () { window.parent.QMShell.go(url); }, wait); }
    };
    window.addEventListener('click', function () { host.tap(); });
    return;
  }

  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, out = null, leaving = false, saved = {};
  var screenName = location.pathname.split('/').pop().replace(/\.html$/, '');

  // ---------- switches ----------
  // 'sounds' = button taps, ship sounds and deck map bell, 'ambiance' = ambiance and distant bells on the 3D ship and maps (both on).
  // 'ship' = the guest tapped the ship's sound on (off until they do).
  var START = { sounds: true, ambiance: true, ship: false };
  function get(name) {
    var v = null;
    try { v = localStorage.getItem('qm.' + name); } catch (e) { }
    if (v !== null) { return v === 'on'; }
    return name in saved ? saved[name] : START[name];
  }
  function set(name, on) {
    saved[name] = on;
    try { localStorage.setItem('qm.' + name, on ? 'on' : 'off'); } catch (e) { }
  }

  // ---------- files ----------
  var ROOM = 'open-room.wav', SHUT = 'close-room.wav';
  var TAP = 'menu.wav', RING = 'bell-ship-1.m4a', FAR = 'ship-bell-2.m4a', AMB = 'ambiance.m4a';
  var bytes = {}, decoded = {};
  function fetchBytes(file) {
    if (!bytes[file]) {
      bytes[file] = fetch(file).then(function (r) { if (!r.ok) { throw new Error(file); } return r.arrayBuffer(); });
      bytes[file].catch(function () { delete bytes[file]; });
    }
    return bytes[file];
  }
  function sound(file) {
    if (!decoded[file]) {
      decoded[file] = fetchBytes(file).then(function (b) { return new Promise(function (res, rej) { ctx.decodeAudioData(b.slice(0), res, rej); }); });
      decoded[file].catch(function () { delete decoded[file]; });
    }
    return decoded[file];
  }
  [TAP, ROOM, SHUT, RING, FAR, AMB].forEach(function (f) { fetchBytes(f).catch(function () { }); });

  // ---------- output ----------
  var amb = null;                                // volume of the ambiance and the distant bells together
  function open() {                              // browsers only let sound start from a tap
    if (!AC) { return null; }
    if (!ctx) {
      ctx = new AC(); out = ctx.createGain(); out.connect(ctx.destination);
      amb = ctx.createGain(); amb.gain.value = 0; amb.connect(out);
      [TAP, ROOM, SHUT, RING, FAR, AMB].forEach(function (f) { sound(f).catch(function () { }); });
    }
    if (ctx.state !== 'running') { ctx.resume(); }
    return ctx;
  }
  function ramp(node, to, secs) {
    var t = ctx.currentTime;
    node.gain.cancelScheduledValues(t);
    node.gain.setValueAtTime(node.gain.value, t);
    node.gain.linearRampToValueAtTime(to, t + secs);
  }
  function play(buffer, level, into) {
    var g = ctx.createGain(); g.gain.value = level; g.connect(into);
    var s = ctx.createBufferSource(); s.buffer = buffer; s.connect(g); s.start(0);
    return { gain: g, source: s };
  }

  // ---------- button taps ----------
  var CLICK = 0.5;
  function effect(file) {
    if (!get('sounds') || !open()) { return; }
    sound(file).then(function (buffer) { play(buffer, CLICK, out); }).catch(function () { });
  }
  function menu() { effect(TAP); }
  function roomOpen() { effect(ROOM); }          // a named room on a deck map, and the X on its window
  function roomClose() { effect(SHUT); }

  // ---------- "Open the deck map" bell ----------
  var BELL = 0.5, ringing = null;
  function bell() {
    if (!get('sounds') || !open()) { return; }
    sound(RING).then(function (buffer) {
      if (ringing) { ramp(ringing.gain, 0, 0.08); ringing.source.stop(ctx.currentTime + 0.1); }   // one bell at a time
      ringing = play(buffer, BELL, out);
    }).catch(function () { });
  }

  // ---------- 3D ship and deck maps: ambiance ----------
  // The file is one seamless loop of LOOP seconds, then its first half second again, so it wraps without a gap.
  var LOOP = 99.624, EDGE = 0.1, FADE_IN = 2, FADE_OUT = 1;
  var looping = null, on = false, timer = null;
  function ambiance() {                          // bring it in line with the screen and the switch
    // moving between the 3D ship and a deck map leaves it playing untouched
    var want = (screenName === 'ship3d' || screenName === 'map') && get('ambiance') && !document.hidden && !leaving;
    if (!want) {
      if (on) { on = false; clearTimeout(timer); ramp(amb, 0, FADE_OUT); }
      return;
    }
    if (!open() || on) { return; }
    on = true;
    if (!looping) {
      looping = sound(AMB).then(function (buffer) {
        var s = ctx.createBufferSource(); s.buffer = buffer; s.loop = true; s.loopStart = EDGE; s.loopEnd = EDGE + LOOP;
        s.connect(amb); s.start(0, EDGE);
      });
      looping.catch(function () { looping = null; on = false; });
    }
    looping.then(function () { if (on) { ramp(amb, 1, FADE_IN); } }).catch(function () { });
    nextBell();
  }
  // A distant bell now and then while the ambiance plays: each waits 30 to 75 seconds, so never closer than 30.
  var GAP = 30, SPREAD = 45, QUIET = 0.18;
  function nextBell() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (on && ctx.state === 'running') {
        sound(FAR).then(function (buffer) { if (on) { play(buffer, QUIET, amb); } }).catch(function () { });
      }
      if (on) { nextBell(); }
    }, (GAP + Math.random() * SPREAD) * 1000);
  }

  // ---------- taps and screens ----------
  function tap() {                               // every tap: wake the audio, so later screens can play
    if (leaving) { return; }
    if (get('sounds') || get('ambiance')) { open(); }
    ambiance();
  }
  function screen(name) { screenName = name; ambiance(); }
  // Only used by a screen opened on its own: fade out before the browser loads the next page.
  function leave(url, wait) {
    if (leaving) { return; }
    leaving = true;
    var go = function () { location.href = url; };
    if (!ctx || ctx.state !== 'running') { setTimeout(go, wait); return; }
    clearTimeout(timer); ramp(out, 0, 0.6);
    setTimeout(function () { ctx.suspend(); setTimeout(go, 100); }, 650);
  }

  window.addEventListener('click', tap);         // runs after the buttons' own actions
  window.addEventListener('pageshow', function (e) {
    leaving = false;
    if (e.persisted && out) { on = false; out.gain.cancelScheduledValues(0); out.gain.value = 1; }
    ambiance();                                  // some browsers allow it at once; iPhone waits for a tap
  });
  document.addEventListener('visibilitychange', function () {
    if (!ctx) { return; }
    if (document.hidden) { ambiance(); ctx.suspend(); }
    else if (get('sounds') || get('ambiance')) { ctx.resume(); ambiance(); }
  });

  window.QMSound = { get: get, set: set, open: open, output: function () { return out; }, menu: menu, roomOpen: roomOpen, roomClose: roomClose, bell: bell, tap: tap,
    screen: screen, ambiance: ambiance, leave: leave, leaving: function () { return leaving; } };
})();
