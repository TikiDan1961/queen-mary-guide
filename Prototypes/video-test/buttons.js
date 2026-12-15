// Tap glow and tap sound for every button (styles in buttons.css); the button marked data-bell rings the bell instead.
(function () {
  var SEL = 'button, a.back, a.open-map';
  function find(e) { return e.target.closest ? e.target.closest(SEL) : null; }
  function light(b) { clearTimeout(b.glowTimer); b.classList.add('tapped'); }
  function fade(b) { clearTimeout(b.glowTimer); b.glowTimer = setTimeout(function () { b.classList.remove('tapped'); }, 450); }
  document.addEventListener('pointerdown', function (e) { var b = find(e); if (b) { light(b); } });
  ['pointerup', 'pointercancel'].forEach(function (n) { document.addEventListener(n, function (e) { var b = find(e); if (b) { fade(b); } }); });
  document.addEventListener('click', function (e) {
    var b = find(e); if (!b) { return; }
    light(b); fade(b);                                   // also covers the keyboard
    var sound = window.QMSound;                          // without it, links still work on their own
    if (sound && b.hasAttribute('data-bell')) { sound.bell(); }   // only the "Open the ... Map" button rings
    else if (sound) {                                    // data-sound names a different one, e.g. closing a room
      var play = sound[b.getAttribute('data-sound')] || sound.menu;
      if (play) { play(); }
    }
    // a link waits a moment before leaving, so its glow is seen
    if (sound && b.tagName === 'A' && e.button === 0 && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault(); sound.leave(b.href, 250);
    }
  });
})();
