// Tap glow for every button (styles in buttons.css), and the bell for every button that does something.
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
    if (!b.hasAttribute('data-nothing')) { window.QMSound.bell(); }   // data-nothing = not working yet, so no bell
    // a link waits a moment before leaving, so its glow is seen
    if (b.tagName === 'A' && e.button === 0 && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault(); window.QMSound.leave(b.href, 250);
    }
  });
})();
