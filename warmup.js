// warmup.js
// Data for the warm-up (the pre-assessment).
// This file only holds data and drawing helpers. It does not touch the page.

// ---------- the words a person can pick for "What drew you to it?" ----------
const REASONS = ["Color", "Shape", "Pattern", "Texture", "Details", "Mood"];

// ---------- palette ----------
const C = {
  butter: "#F4E08E",  // warm
  powder: "#A9C9EE",  // cool
  blush: "#F3CCDD",   // muted pink
  barbie: "#E4308F",  // bold pink (same hue family as blush)
  ivory: "#F3EEE4",
  navy: "#2B2F4A",
  black: "#1A1416",
  rose: "#E58AAE",
  cream: "#F6EBDD",
  plum: "#5B3E6B",
  sage: "#9FB59C"
};

// ---------- small drawing helpers ----------
let uidCount = 0;
function uid(prefix) {
  uidCount += 1;
  return prefix + uidCount;   // every pattern needs its own id on the page
}

// "ln" is the colour of the thin detail lines (RGB):
// dark lines on light clothes, light lines on black clothes.
const DARK = "23,5,9";
const LIGHT = "255,255,255";

function edge(ln) {
  return 'stroke="rgba(' + ln + ',.32)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"';
}
function line(d, a, ln) {
  return '<path d="' + d + '" fill="none" stroke="rgba(' + ln + ',' + a + ')" stroke-width="1.2" stroke-linecap="round"/>';
}
function buttons(y0, y1, n, ln) {
  let out = "";
  for (let i = 0; i < n; i++) {
    const y = y0 + (y1 - y0) * i / (n - 1);
    out += '<circle cx="100" cy="' + y + '" r="1.9" fill="rgba(' + ln + ',.5)"/>';
  }
  return out;
}
function beltColor(ln) {
  return ln === LIGHT ? "rgba(255,255,255,.22)" : "rgba(23,5,9,.55)";
}

// wrap drawing pieces into one svg
function svg(inner, defs) {
  return '<svg class="garment" viewBox="0 0 200 350" height="320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    (defs || "") + inner + "</svg>";
}

// ---------- fills: patterns and textures ----------
function stripesDef(id, a, b) {
  return '<defs><pattern id="' + id + '" width="12" height="12" patternUnits="userSpaceOnUse">' +
    '<rect width="12" height="12" fill="' + a + '"/><rect width="6" height="12" fill="' + b + '"/></pattern></defs>';
}
function dotsDef(id, bg, fg) {
  return '<pattern id="' + id + '" width="14" height="14" patternUnits="userSpaceOnUse">' +
    '<rect width="14" height="14" fill="' + bg + '"/><circle cx="7" cy="7" r="2.8" fill="' + fg + '"/></pattern>';
}
function imageDef(id, src) {
  return '<pattern id="' + id + '" width="200" height="350" patternUnits="userSpaceOnUse">' +
    '<image href="' + src + '" width="200" height="350" preserveAspectRatio="xMidYMid slice"/></pattern>';
}
function silkDef(id) {
  return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#8FA88C"/><stop offset=".25" stop-color="#CBDCC8"/>' +
    '<stop offset=".45" stop-color="#93AD90"/><stop offset=".7" stop-color="#D7E5D3"/>' +
    '<stop offset="1" stop-color="#86A083"/></linearGradient></defs>';
}

// ---------- the four garment shapes ----------
function dressStructured(fill, ln) {
  const S = edge(ln);
  return '' +
    '<path d="M68 32 L87 24 L100 46 L113 24 L132 32 L141 53 L133 67 L132 132 Q152 210 168 330 Q100 344 32 330 Q48 210 68 132 L67 67 L59 53 Z" fill="' + fill + '" ' + S + '/>' +
    '<path d="M87 24 L100 46 L88 58 L72 38 Z" fill="rgba(255,255,255,.35)" ' + S + '/>' +
    '<path d="M113 24 L100 46 L112 58 L128 38 Z" fill="rgba(255,255,255,.35)" ' + S + '/>' +
    buttons(66, 120, 5, ln) +
    '<rect x="65" y="126" width="70" height="10" rx="2" fill="' + beltColor(ln) + '" ' + S + '/>' +
    '<rect x="95" y="124" width="10" height="14" rx="2" fill="rgba(255,255,255,.55)" ' + S + '/>' +
    line("M100 138 L100 336", 0.22, ln) + line("M82 140 Q72 240 62 334", 0.22, ln) + line("M118 140 Q128 240 138 334", 0.22, ln);
}

function dressFlowing(fill, ln) {
  const S = edge(ln);
  const strap = fill.indexOf("url") === 0 ? C.plum : fill;
  return '' +
    '<path d="M84 10 L88 50 M116 10 L112 50" stroke="' + strap + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M86 48 Q100 66 114 48 L123 98 Q134 210 168 334 Q134 342 100 337 Q66 342 32 334 Q66 210 77 98 Z" fill="' + fill + '" ' + S + '/>' +
    '<path d="M90 62 Q100 74 110 62" fill="none" stroke="rgba(' + ln + ',.25)" stroke-width="1.2"/>' +
    line("M99 150 Q95 250 88 337", 0.16, ln) + line("M114 156 Q126 252 140 335", 0.16, ln) + line("M84 156 Q70 252 58 335", 0.16, ln);
}

function outfitTailored(top, bottom, ln) {
  const S = edge(ln);
  return '' +
    '<path d="M66 126 L134 126 L138 152 L136 336 L104 336 L100 196 L96 336 L64 336 L62 152 Z" fill="' + bottom + '" ' + S + '/>' +
    line("M82 160 L82 336", 0.18, ln) + line("M118 160 L118 336", 0.18, ln) + line("M100 130 L100 196", 0.22, ln) +
    line("M68 136 L80 156", 0.22, ln) + line("M132 136 L120 156", 0.22, ln) +
    '<path d="M66 32 L86 24 L100 46 L114 24 L134 32 L134 130 L66 130 Z" fill="' + top + '" ' + S + '/>' +
    '<path d="M66 32 L50 40 L40 150 L58 154 L68 88 Z" fill="' + top + '" ' + S + '/>' +
    '<path d="M134 32 L150 40 L160 150 L142 154 L132 88 Z" fill="' + top + '" ' + S + '/>' +
    line("M42 142 L59 146", 0.3, ln) + line("M158 142 L141 146", 0.3, ln) +
    '<path d="M86 24 L100 46 L88 58 L72 38 Z" fill="rgba(255,255,255,.35)" ' + S + '/>' +
    '<path d="M114 24 L100 46 L112 58 L128 38 Z" fill="rgba(255,255,255,.35)" ' + S + '/>' +
    buttons(66, 120, 5, ln) +
    '<rect x="65" y="124" width="70" height="9" rx="2" fill="' + beltColor(ln) + '" ' + S + '/>' +
    '<rect x="95" y="122" width="10" height="13" rx="2" fill="rgba(255,255,255,.5)" ' + S + '/>';
}

function outfitRelaxed(top, bottom, ln) {
  const S = edge(ln);
  return '' +
    '<path d="M72 150 L128 150 L170 336 L110 336 L100 216 L90 336 L30 336 Z" fill="' + bottom + '" ' + S + '/>' +
    line("M84 154 L74 236", 0.18, ln) + line("M116 154 L126 236", 0.18, ln) + line("M100 156 L100 216", 0.2, ln) +
    '<path d="M52 34 L86 24 Q100 42 114 24 L148 34 L176 132 L152 144 L146 86 L150 182 Q100 192 50 182 L54 86 L48 144 L24 132 Z" fill="' + top + '" ' + S + '/>' +
    '<path d="M86 24 Q100 42 114 24" fill="none" stroke="rgba(' + ln + ',.3)" stroke-width="3" stroke-linecap="round"/>' +
    line("M52 172 Q100 182 150 172", 0.25, ln) + line("M50 134 L56 94", 0.14, ln) + line("M150 134 L144 94", 0.14, ln);
}

// ---------- put a look on the garment set the person chose ----------
// kind is "dress" or "outfit". The look only changes the top (or the whole dress).
function wear(kind, fill, defs) {
  if (kind === "dress") {
    return svg(dressStructured(fill, DARK), defs);
  }
  return svg(outfitTailored(fill, C.navy, DARK), defs);
}

// ---------- the busy look for round 3 ----------
function bow(cx, cy) {
  const P = C.plum;
  return '<path d="M' + cx + ' ' + cy + ' Q' + (cx - 14) + ' ' + (cy - 12) + ' ' + (cx - 20) + ' ' + (cy - 3) + ' Q' + (cx - 18) + ' ' + (cy + 8) + ' ' + cx + ' ' + cy + ' Z" fill="' + P + '"/>' +
    '<path d="M' + cx + ' ' + cy + ' Q' + (cx + 14) + ' ' + (cy - 12) + ' ' + (cx + 20) + ' ' + (cy - 3) + ' Q' + (cx + 18) + ' ' + (cy + 8) + ' ' + cx + ' ' + cy + ' Z" fill="' + P + '"/>' +
    '<path d="M' + (cx - 2) + ' ' + (cy + 3) + ' L' + (cx - 9) + ' ' + (cy + 22) + ' L' + (cx - 3) + ' ' + (cy + 18) + ' L' + cx + ' ' + (cy + 24) + ' Z" fill="' + P + '"/>' +
    '<path d="M' + (cx + 2) + ' ' + (cy + 3) + ' L' + (cx + 9) + ' ' + (cy + 22) + ' L' + (cx + 3) + ' ' + (cy + 18) + ' L' + cx + ' ' + (cy + 24) + ' Z" fill="' + P + '"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="3.6" fill="#7A5A8C"/>';
}

function maximalDress() {
  const ps = uid("ps"), pd = uid("pd");
  const defs = stripesDef(ps, C.cream, C.rose).replace("</defs>", dotsDef(pd, C.rose, C.cream) + "</defs>");
  const S = edge(DARK);
  let scallops = "";
  [40, 55, 70, 85, 100, 115, 130, 145, 160].forEach(function (x) {
    scallops += '<circle cx="' + x + '" cy="330" r="8" fill="' + C.cream + '" ' + S + '/>';
  });
  const inner = dressStructured("url(#" + pd + ")", DARK) +
    '<path d="M68 32 L87 24 L100 46 L113 24 L132 32 L141 53 L133 67 L132 132 L68 132 L67 67 L59 53 Z" fill="url(#' + ps + ')" ' + S + '/>' +
    bow(100, 46) + buttons(92, 120, 3, "91,62,107") +
    '<rect x="65" y="126" width="70" height="10" rx="2" fill="' + C.plum + '" ' + S + '/>' +
    '<rect x="95" y="124" width="10" height="14" rx="2" fill="' + C.rose + '" ' + S + '/>' +
    scallops +
    '<path d="M36 306 L164 306 L168 330 L32 330 Z" fill="' + C.cream + '"/>' +
    '<path d="M36 306 L164 306" stroke="rgba(23,5,9,.3)" stroke-width="1.2" fill="none"/>';
  return svg(inner, defs);
}

function maximalOutfit() {
  const a = uid("mx"), b = uid("mp");
  const defs = "<defs>" + imageDef(a, "images/stripes.jpg") + imageDef(b, "images/plaid.jpg") + "</defs>";
  return svg(outfitTailored("url(#" + a + ")", "url(#" + b + ")", DARK), defs);
}

// ---------- the setup question (before round 1) ----------
const warmupSetup = {
  question: "Which do you reach for more often?",
  hint: "We'll use this to show you things you'd actually wear.",
  options: [
    { key: "dress",  label: "Dresses & skirts", art: function () { return svg(dressStructured(C.ivory, DARK)); } },
    { key: "outfit", label: "Tops & trousers",  art: function () { return svg(outfitTailored(C.ivory, C.navy, DARK)); } }
  ],
  bothLabel: "Both / it depends"
};

// ---------- the six rounds ----------
// "truth" is what really changes between the two options (used to check "What drew you to it?").
// "moods" is a draft of which mood each answer points towards. Edit these as you see fit.
const MOOD = {
  elegant: "Elegant / Chic",
  vintage: "Vintage",
  sweet: "Sweet",
  street: "Cool / Street",
  casual: "Casual"
};

const warmupRounds = [
  {
    id: "temperature", name: "Color temperature", truth: ["Color"],
    options: [
      { key: "warm", label: "Warm", moods: [MOOD.vintage, MOOD.casual],
        art: function (kind) { return wear(kind, C.butter); } },
      { key: "cool", label: "Cool", moods: [MOOD.elegant, MOOD.street],
        art: function (kind) { return wear(kind, C.powder); } }
    ]
  },
  {
    id: "intensity", name: "Color intensity", truth: ["Color"],
    options: [
      { key: "muted", label: "Muted", moods: [MOOD.elegant, MOOD.sweet, MOOD.casual],
        art: function (kind) { return wear(kind, C.blush); } },
      { key: "bold", label: "Bold", moods: [MOOD.street, MOOD.vintage],
        art: function (kind) { return wear(kind, C.barbie); } }
    ]
  },
  {
    id: "complexity", name: "Minimal or maximal", truth: ["Details", "Pattern"],
    options: [
      { key: "minimal", label: "Minimal", moods: [MOOD.elegant, MOOD.street],
        art: function (kind) { return wear(kind, C.ivory); } },
      { key: "maximal", label: "Maximal", moods: [MOOD.vintage, MOOD.sweet],
        art: function (kind) { return kind === "dress" ? maximalDress() : maximalOutfit(); } }
    ]
  },
  {
    id: "surface", name: "Pattern or texture", truth: ["Pattern", "Texture"],
    options: [
      { key: "pattern", label: "Pattern", moods: [MOOD.vintage, MOOD.sweet],
        art: function (kind) { const id = uid("st"); return wear(kind, "url(#" + id + ")", stripesDef(id, C.cream, C.sage)); } },
      { key: "texture", label: "Texture", moods: [MOOD.elegant, MOOD.street],
        art: function (kind) { const id = uid("sk"); return wear(kind, "url(#" + id + ")", silkDef(id)); } }
    ]
  },
  {
    id: "silhouette", name: "Silhouette", truth: ["Shape"],
    options: [
      { key: "structured", label: "Structured", moods: [MOOD.elegant, MOOD.street],
        art: function (kind) {
          return kind === "dress" ? svg(dressStructured(C.black, LIGHT)) : svg(outfitTailored(C.black, C.black, LIGHT));
        } },
      { key: "flowing", label: "Flowing", moods: [MOOD.vintage, MOOD.sweet, MOOD.casual],
        art: function (kind) {
          return kind === "dress" ? svg(dressFlowing(C.black, LIGHT)) : svg(outfitRelaxed(C.black, C.black, LIGHT));
        } }
    ]
  },
  {
    // Round 6 uses two real photos. Put the file names in "photo" when you have them.
    id: "mood", name: "Overall mood", truth: ["Mood"], points: 2,
    options: [
    { key: "elegant", label: "Elegant / Chic", moods: [MOOD.elegant], photo: "images/IMG_0187.jpg",
      art: function () { return '<img class="warmup-photo" src="images/IMG_0187.jpg" alt="Elegant / Chic outfit" />'; } },
    { key: "street", label: "Cool / Street", moods: [MOOD.street], photo: "images/IMG_0188.jpg",
      art: function () { return '<img class="warmup-photo" src="images/IMG_0188.jpg" alt="Cool / Street outfit" />'; } }
    ]
  }
];

// ---------- the sentence shown for each answer on the results page ----------
// Edit these in your own words. Keep them tentative ("tends to", "pulled you in").
const warmupResultText = {
  temperature: {
    warm: "Warm tones pulled you in more.",
    cool: "Cool tones pulled you in more."
  },
  intensity: {
    muted: "You reached for softer, muted color.",
    bold: "You reached for bold, saturated color."
  },
  complexity: {
    minimal: "You preferred things pared back.",
    maximal: "You preferred more going on."
  },
  surface: {
    pattern: "Pattern caught your eye before texture did.",
    texture: "Texture caught your eye before pattern did."
  },
  silhouette: {
    structured: "You liked a shape with structure.",
    flowing: "You liked a shape that moves."
  },
  mood: {
    elegant: "The Elegant / Chic mood felt more like you.",
    street: "The Cool / Street mood felt more like you."
  },
  none: "Neither one did it for you this time."
};
