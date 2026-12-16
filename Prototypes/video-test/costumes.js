// Costume cutout boards for the photo page (postcard.html). Our own simple drawings, for testing.
// Each board is 900 x 1200. The guest's photo shows through the face hole (HOLE), between two layers:
// "under" is the ship scene and the clothes, "over" is the collar and hat that sit on top of the face.
// Nothing paints skin, so the board suits any guest: collars come up to the chin and arms end below the picture.
var HOLE = { x: 450, y: 400, rx: 122, ry: 158 };
var COSTUMES = (function () {
  function svg(inside) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">' + inside + '</svg>';
  }

  // the deck behind every costume: sky, sea, a red funnel, the rail and a life ring
  var scene =
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f9ccc"/><stop offset="1" stop-color="#e3f0f4"/></linearGradient></defs>' +
    '<rect width="900" height="760" fill="url(#sky)"/>' +
    '<g fill="#fff" opacity=".85"><ellipse cx="660" cy="170" rx="130" ry="42"/><ellipse cx="600" cy="150" rx="70" ry="44"/><ellipse cx="710" cy="142" rx="60" ry="36"/>' +
    '<ellipse cx="300" cy="80" rx="95" ry="28"/><ellipse cx="330" cy="62" rx="50" ry="30"/></g>' +
    '<path d="M62 190h170l14 560H48z" fill="#c23b31"/><path d="M62 190h170l3 100H59z" fill="#161616"/>' +
    '<path d="M57 385h181v12H57zM54 490h187v12H54z" fill="#161616"/>' +
    '<rect y="700" width="900" height="230" fill="#2d5b7a"/>' +
    '<path d="M0 735q40-10 80 0t80 0 80 0M560 745q40-10 80 0t80 0 80 0M40 800q40-10 80 0t80 0M640 815q40-10 80 0t80 0" stroke="#9cc3d6" stroke-width="5" fill="none"/>' +
    '<rect y="905" width="900" height="295" fill="#a97848"/>' +
    '<path d="M0 955h900M0 1010h900M0 1065h900M0 1120h900M0 1170h900" stroke="#7c5430" stroke-width="4"/>' +
    '<g stroke="#f3eee0" stroke-width="12"><path d="M30 790v150M170 790v150M730 790v150M870 790v150"/></g>' +
    '<path d="M0 832h900M0 878h900" stroke="#f3eee0" stroke-width="9"/>' +
    '<rect y="772" width="900" height="24" rx="6" fill="#7a4a26"/>' +
    '<g transform="translate(770 640)"><circle r="78" fill="none" stroke="#f6f1e4" stroke-width="36"/>' +
    '<circle r="78" fill="none" stroke="#c23b31" stroke-width="36" stroke-dasharray="40 82.5" stroke-dashoffset="20"/>' +
    '<path id="ring" d="M-78 0a78 78 0 0 1 156 0" fill="none"/>' +
    '<text font-family="Georgia,serif" font-size="21" font-weight="700" fill="#152447" text-anchor="middle" dominant-baseline="middle"><textPath href="#ring" startOffset="50%">QUEEN MARY</textPath></text></g>';

  var body = 'M450 578C330 582 232 626 204 742L150 1200H750L696 742C668 626 570 582 450 578Z';
  var arms = '<path d="M268 760q-26 220-22 440M632 760q26 220 22 440" stroke="rgba(0,0,0,.45)" stroke-width="7" fill="none"/>';

  var captain = {
    under: scene + '<path d="' + body + '" fill="#172a52"/>' + arms +
      '<path d="M372 590L450 790 528 590 500 575 450 680 400 575Z" fill="#fff"/>' +
      '<path d="M372 590L318 668l52 22-30 36 110 140V790ZM528 590l54 78-52 22 30 36-110 140V790Z" fill="#0f1f40" stroke="#2c4072" stroke-width="4"/>' +
      '<g fill="#e3b84e" stroke="#8a6a1e" stroke-width="3"><circle cx="402" cy="915" r="17"/><circle cx="498" cy="915" r="17"/><circle cx="402" cy="1005" r="17"/><circle cx="498" cy="1005" r="17"/><circle cx="402" cy="1095" r="17"/><circle cx="498" cy="1095" r="17"/></g>' +
      '<path d="M232 650l96-42 12 26-96 44zM668 650l-96-42-12 26 96 44z" fill="#e3b84e"/>' +
      '<path d="M164 1070l88 3M163 1092l88 3M161 1114l88 3M160 1136l88 3M736 1070l-88 3M737 1092l-88 3M739 1114l-88 3M740 1136l-88 3" stroke="#e3b84e" stroke-width="10"/>' +
      '<path d="M520 830h72" stroke="#e3b84e" stroke-width="8"/><path d="M528 814h56" stroke="#c23b31" stroke-width="10"/>',
    over: '<path d="M362 528q88 70 176 0l14 58-52 40-50-46-50 46-52-40Z" fill="#fff" stroke="#c9ced6" stroke-width="3"/>' +
      '<path d="M428 578h44l-10 30 22 140-34 42-34-42 22-140Z" fill="#111"/>' +
      '<path d="M306 268c-46-92 40-150 144-150s190 58 144 150Z" fill="#fbf8ef" stroke="#c9c3b2" stroke-width="4"/>' +
      '<path d="M318 256q132-24 264 0l-6 46q-126-22-252 0Z" fill="#111"/>' +
      '<path d="M316 296q134-26 268 0 4 40-30 46-104-32-208 0-34-6-30-46Z" fill="#161616"/>' +
      '<path d="M330 296q120-22 240 0" stroke="#e3b84e" stroke-width="8" fill="none"/>' +
      '<circle cx="450" cy="246" r="36" fill="#e3b84e"/><path d="M450 224v44M434 236h32M428 252q4 18 22 18t22-18" stroke="#172a52" stroke-width="6" fill="none"/>'
  };

  var sailor = {
    under: scene + '<path d="' + body + '" fill="#f7f4ea"/>' + arms +
      '<path d="M372 582L262 640l26 150 162 70 162-70 26-150-110-58-78 190Z" fill="#17305e"/>' +
      '<path d="M352 608l-68 40 20 122 146 62 146-62 20-122-68-40" stroke="#fff" stroke-width="7" fill="none"/>' +
      '<path d="M360 626l-52 30 16 98 126 54 126-54 16-98-52-30" stroke="#fff" stroke-width="4" fill="none"/>' +
      '<path d="M200 1100h500" stroke="#d8d2c2" stroke-width="6"/>',
    over: '<path d="M366 530q84 66 168 0l8 52-92 116-92-116Z" fill="#f7f4ea" stroke="#cfc9b8" stroke-width="3"/>' +
      '<path d="M394 612l56 62 56-62 16 30-50 56 34 132-42-30-14 40-14-40-42 30 34-132-50-56Z" fill="#14171f"/><circle cx="450" cy="690" r="22" fill="#232838"/>' +
      '<path d="M308 250c-30-96 52-128 142-128s172 32 142 128Z" fill="#fbf8ef" stroke="#cfc9b8" stroke-width="4"/>' +
      '<path d="M312 238q138-34 276 0v56q-138-32-276 0Z" fill="#14213f"/>' +
      '<text x="450" y="266" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="3" fill="#e3b84e" text-anchor="middle">QUEEN MARY</text>'
  };

  var dinner = {
    under: scene + '<path d="' + body + '" fill="#141418"/>' + arms +
      '<path d="M366 588L450 900 534 588Z" fill="#fbfaf6"/>' +
      '<path d="M366 588L322 690l40 16-22 40 110 160ZM534 588l44 102-40 16 22 40-110 160Z" fill="#2b2b33" stroke="#45454f" stroke-width="4"/>' +
      '<g fill="#222"><circle cx="450" cy="720" r="9"/><circle cx="450" cy="780" r="9"/><circle cx="450" cy="840" r="9"/></g>' +
      '<g fill="#e8e4d8"><circle cx="450" cy="975" r="17"/><circle cx="450" cy="1060" r="17"/></g>' +
      '<path d="M548 790l22-30 18 20 20-24 12 34Z" fill="#fff"/><path d="M542 792h86" stroke="#45454f" stroke-width="6"/>',
    over: '<path d="M364 532q86 68 172 0l6 56-52 34-40-44-40 44-52-34Z" fill="#fff" stroke="#c9ced6" stroke-width="3"/>' +
      '<path d="M450 600l-78-34q-14 36 0 70ZM450 600l78-34q14 36 0 70Z" fill="#0b0b0d"/><rect x="434" y="582" width="32" height="38" rx="9" fill="#1c1c22"/>' +
      '<path d="M334 282V84q116-30 232 0v198Z" fill="#131317"/><path d="M334 224q116-22 232 0v46q-116-22-232 0Z" fill="#33333d"/>' +
      '<path d="M352 96v110" stroke="rgba(255,255,255,.22)" stroke-width="12" fill="none"/>' +
      '<path d="M258 300q10-34 76-30 116-24 232 0 66-4 76 30-20 22-76 6-116-30-232 0-56 16-76-6Z" fill="#0d0d10"/>'
  };

  var fur = '';                                   // the stole: rows of soft tufts from the chin to the shoulders
  [[352, 560, 34], [392, 592, 38], [450, 604, 40], [508, 592, 38], [548, 560, 34],
   [308, 610, 46], [592, 610, 46], [268, 668, 50], [632, 668, 50], [240, 736, 46], [660, 736, 46],
   [352, 628, 44], [548, 628, 44], [308, 690, 42], [592, 690, 42]].forEach(function (t, i) {
    fur += '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="' + t[2] + '" fill="' + (i % 2 ? '#efe6d2' : '#e2d6bd') + '"/>';
  });

  var gown = {
    under: scene + '<path d="' + body + '" fill="#10584a"/>' + arms +
      '<path d="M330 700q120 120 240 0l-20 500H350Z" fill="#14685a"/>' +
      '<path d="M370 800q-20 200-10 400M450 830v370M530 800q20 200 10 400" stroke="#0b4237" stroke-width="7" fill="none"/>',
    over: fur +
      '<path d="M392 604q-26 190 58 232 84-42 58-232" stroke="#fbf6e8" stroke-width="15" stroke-linecap="round" stroke-dasharray="1 19" fill="none"/>' +
      '<circle cx="450" cy="846" r="20" fill="#e3b84e"/><circle cx="450" cy="846" r="9" fill="#9fd8e8"/>' +
      '<path d="M606 168q96-118 130-96-26 24-40 62 34-20 60-12-52 30-72 84Z" fill="#d8b24a"/>' +
      '<path d="M300 292c-18-112 92-176 200-164 92 10 148 70 134 120-116-20-230-4-334 44Z" fill="#7d2038"/>' +
      '<path d="M286 290q146-92 362-46 18 24-4 40-190-34-340 40-30-8-18-34Z" fill="#661a2e"/>' +
      '<path d="M306 262q132-70 318-44" stroke="#d8b24a" stroke-width="12" fill="none"/>'
  };

  return {
    captain: { under: svg(captain.under), over: svg(captain.over) },
    sailor: { under: svg(sailor.under), over: svg(sailor.over) },
    dinner: { under: svg(dinner.under), over: svg(dinner.over) },
    gown: { under: svg(gown.under), over: svg(gown.over) }
  };
})();
