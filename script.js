// Polka Dot 的五种风格；detail 是点开后看到的更多内容
const polkaDotStyles = [
  { mood: "Elegant / Chic", tagline: "Classic & Refined · Large Dots",
    detail: "A French countryside kind of elegance: polished and romantic without trying too hard." },
  { mood: "Vintage",        tagline: "Retro Romance · Large Dots",
    detail: "A mix-and-match retro feel, where dots sit next to other vintage pieces and the whole outfit still looks like one story." },
  { mood: "Sweet",          tagline: "Mini Dots · Ruffled Trim",
    detail: "Pure sweetness. It suits a younger, playful energy and works well for a cute date." },
  { mood: "Cool / Street",  tagline: "Urban Edge · Bold Dots",
    detail: "A streetwear take on dots, with a cool, sharp attitude." },
  { mood: "Casual",         tagline: "Everyday Comfort · Soft Dots",
    detail: "Relaxed but with real quality, an effortless and elevated look that could even work in a professional setting." },
];

const container = document.getElementById("polka-styles");
const moodCount = document.getElementById("mood-count");
const moodDetail = document.getElementById("mood-detail");
const screens = document.querySelectorAll(".screen");
const siteHeader = document.getElementById("site-header");
const hero = document.getElementById("hero");

// groups: each group is one rail of elements that scrolls sideways
const groups = [
  { name: "Patterns", blurb: "Find your rhythm in the details." },
  { name: "Texture / Materials", blurb: "Explore the way a fabric feels." },
];

// elements: add one line here (and one image in /images) to add a new element
const elements = [
  // Patterns
  { name: "Plaid / Check",  group: "Patterns", tag: "Geometric", image: "images/plaid.jpg",      also: "gingham tartan checkered" },
  { name: "Stripes",        group: "Patterns", tag: "Geometric", image: "images/stripes.jpg",    also: "striped pinstripe" },
  { name: "Polka Dot",      group: "Patterns", tag: "Geometric", image: "images/polka-dot.jpg",  also: "dots spots", ready: true },
  { name: "Floral",         group: "Patterns", tag: "Nature",    image: "images/floral.jpg",     also: "ditsy flower flowers blossom" },
  { name: "Paisley",        group: "Patterns", tag: "Nature",    image: "images/paisley.jpg",    also: "cashew teardrop" },
  { name: "Leopard",        group: "Patterns", tag: "Animal",    image: "images/leopard.jpg",    also: "cheetah spots animal print" },
  { name: "Zebra",          group: "Patterns", tag: "Animal",    image: "images/zebra.jpg",      also: "stripes animal print" },
  { name: "Camouflage",     group: "Patterns", tag: "Trend",     image: "images/camouflage.jpg", also: "camo army" },
  // Texture / Materials
  { name: "Lace",           group: "Texture / Materials", tag: "Sheer",   image: "images/lace.jpg",      also: "openwork eyelet" },
  { name: "Mesh / Organza", group: "Texture / Materials", tag: "Sheer",   image: "images/mesh.jpg",      also: "tulle net organza sheer" },
  { name: "Silk",           group: "Texture / Materials", tag: "Sheen",   image: "images/silk.jpg",      also: "satin" },
  { name: "Leather",        group: "Texture / Materials", tag: "Sheen",   image: "images/leather.jpg",   also: "patent glossy vinyl" },
  { name: "Velvet",         group: "Texture / Materials", tag: "Sheen",   image: "images/velvet.jpg",    also: "velour" },
  { name: "Denim",          group: "Texture / Materials", tag: "Texture", image: "images/denim.jpg",     also: "jeans" },
  { name: "Tweed",          group: "Texture / Materials", tag: "Texture", image: "images/tweed.jpg",     also: "woven boucle" },
  { name: "Knit",           group: "Texture / Materials", tag: "Warm",    image: "images/knit.jpg",      also: "cable knit sweater wool" },
  { name: "Shearling",      group: "Texture / Materials", tag: "Warm",    image: "images/shearling.jpg", also: "fleece sherpa" },
  { name: "Fur & Feather",  group: "Texture / Materials", tag: "Warm",    image: "images/fur.jpg",       also: "faux fur plume" },
];

const elementList = document.getElementById("element-list");
// background words: the element names, listed twice so the slow drift loops without a jump
const heroWords = document.getElementById("hero-words");
const wordNames = elements.map(function (el) {
  return el.name.split(" / ")[0];   // "Plaid / Check" -> "Plaid"
});
heroWords.textContent = wordNames.concat(wordNames).join("  ·  ");
const elementMessage = document.getElementById("element-message");

// searchText: 
let searchText = "";

// selectedMood: 
let selectedMood = null;
let savedLooks = JSON.parse(localStorage.getItem("savedLooks") || "[]");
const lookHeights = [220, 300, 260, 340, 240, 280, 320, 230];   // placeholder tile heights
// screen: which of the three screens is showing: "intro", "elements" or "detail"
let screen = "intro";
// doorsOpen: true while the wardrobe doors are swinging open on the intro screen
let doorsOpen = false;

// render: draws the mood cards, highlights the picked one, and shows its detail and a status line
function render() {
    screens.forEach(function (s) {
    s.hidden = s.dataset.screen !== screen;
  });
  siteHeader.hidden = screen === "intro";
    document.body.classList.toggle("inside", screen !== "intro");
    hero.classList.toggle("open", doorsOpen);
  container.innerHTML = "";
  moodDetail.innerHTML = "";

    // mood cards: clicking one opens that mood's inspiration board
  container.innerHTML = "";
  polkaDotStyles.forEach(function (style, i) {
    const card = document.createElement("div");
    card.className = "mood-card";

    card.innerHTML =
      '<span class="mood-arrow">↗</span>' +
      '<div class="mood-tile t' + (i + 1) + '"></div>' +
      "<h3>" + style.mood + "</h3>" +
      "<p>" + style.tagline + "</p>";

    card.addEventListener("click", function () {
      selectedMood = style.mood;
      screen = "mood";
      render();
      window.scrollTo(0, 0);
    });
    container.appendChild(card);
  });

  // inspiration board for the chosen mood
  const inspoGrid = document.getElementById("inspo-grid");
  inspoGrid.innerHTML = "";
  const current = polkaDotStyles.findIndex(function (s) { return s.mood === selectedMood; });

  if (current !== -1) {
    const s = polkaDotStyles[current];
    document.getElementById("mood-title").textContent = s.mood;
    document.getElementById("mood-tagline").textContent = s.tagline;
    document.getElementById("mood-text").textContent = s.detail;

    const heights = lookHeights;
    heights.forEach(function (h, n) {
      const id = s.mood + "-" + n;
      const isSaved = savedLooks.includes(id);

      const tile = document.createElement("div");
      tile.className = "inspo t" + (current + 1);
      tile.style.height = h + "px";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "save-heart" + (isSaved ? " saved" : "");
      btn.textContent = isSaved ? "♥ Saved" : "♡ Save";
      btn.setAttribute("aria-pressed", isSaved);

      btn.addEventListener("click", function () {
        if (isSaved) {
          savedLooks = savedLooks.filter(function (x) { return x !== id; });
        } else {
          savedLooks.push(id);
        }
                localStorage.setItem("savedLooks", JSON.stringify(savedLooks));
        render();
      });

      tile.appendChild(btn);
      inspoGrid.appendChild(tile);
    });
  }
    // My closet page
  const closetGrid = document.getElementById("closet-grid");
  closetGrid.innerHTML = "";
  document.getElementById("closet-empty").hidden = savedLooks.length > 0;
  document.getElementById("nav-closet").textContent =
    "My closet" + (savedLooks.length > 0 ? " (" + savedLooks.length + ")" : "");

  savedLooks.forEach(function (id) {
    const cut = id.lastIndexOf("-");
    const moodName = id.slice(0, cut);
    const n = Number(id.slice(cut + 1));
    const idx = polkaDotStyles.findIndex(function (s) { return s.mood === moodName; });
    if (idx === -1) return;

    const tile = document.createElement("div");
    tile.className = "inspo t" + (idx + 1);
    tile.style.height = lookHeights[n] + "px";

    const label = document.createElement("span");
    label.className = "closet-label";
    label.textContent = moodName;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "save-heart saved";
    remove.textContent = "Remove";
    remove.addEventListener("click", function () {
      savedLooks = savedLooks.filter(function (x) { return x !== id; });
      localStorage.setItem("savedLooks", JSON.stringify(savedLooks));
      render();
    });

    tile.appendChild(label);
    tile.appendChild(remove);
    closetGrid.appendChild(tile);
  });

    // Home: a short rail of elements and the closet count
    const homeRails = document.getElementById("home-rails");
  homeRails.innerHTML = "";

  [{ name: "All" }].forEach(function (group) {
    const section = document.createElement("div");
    section.className = "rail-group";

    const head = document.createElement("div");
    head.className = "rail-head";
    const title = document.createElement("h3");
    title.textContent = group.name;
    head.appendChild(title);

    const row = document.createElement("div");
    row.className = "rail-row";

    elements.filter(function (el) {
      return true;
    }).forEach(function (el) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "hang-card " + (el.ready ? "is-ready" : "is-soon");

      const img = document.createElement("img");
      img.src = el.image;
      img.alt = "";
      img.loading = "lazy";
      img.onerror = function () { img.hidden = true; };

      const name = document.createElement("span");
      name.textContent = el.name;
      const tag = document.createElement("small");
      tag.textContent = el.ready ? el.tag : "Coming soon";

      card.append(img, name, tag);
      card.addEventListener("click", function () {
        if (el.ready) {
          screen = "detail";
          render();
          window.scrollTo(0, 0);
        }
      });
      row.appendChild(card);
    });

    section.appendChild(row);
    homeRails.appendChild(section);
  });

  document.getElementById("home-count").textContent =
    savedLooks.length + (savedLooks.length === 1 ? " look" : " looks") + " in your closet";
  // 状态行也由 state 算出来
  

  if (selectedMood === null) {
    moodCount.textContent = "Pick a mood to see how it reads.";
  } else {
    moodCount.textContent = "Selected: " + selectedMood;
  }

    // 画元素列表：if 用 matchesSearch 的答案，决定每个元素显不显示
    // draw the element rails: one rail per group, each card hangs from it
  elementList.innerHTML = "";
  let shownElements = 0;

  groups.forEach(function (group) {
    const matches = elements.filter(function (el) {
      return el.group === group.name && matchesSearch(el);
    });
    if (matches.length === 0) return;

    const section = document.createElement("div");
    section.className = "rail-group";

    const head = document.createElement("div");
    head.className = "rail-head";
    const title = document.createElement("h3");
    title.textContent = group.name;
    const blurb = document.createElement("p");
    blurb.textContent = group.blurb;
    head.appendChild(title);
    head.appendChild(blurb);

    const row = document.createElement("div");
    row.className = "rail-row";

    matches.forEach(function (el) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "hang-card " + (el.ready ? "is-ready" : "is-soon");

      const img = document.createElement("img");
      img.src = el.image;
      img.alt = "";
      img.loading = "lazy";
      img.addEventListener("error", function () { img.style.display = "none"; });

          const label = document.createElement("span");
      label.textContent = el.name;
      const tag = document.createElement("small");
      tag.textContent = el.tag;

      card.appendChild(img);
      card.appendChild(label);
      card.appendChild(tag);

      if (el.ready) {
        card.addEventListener("click", function () {
          screen = "detail";
          render();
        });
      }

      row.appendChild(card);
      shownElements = shownElements + 1;
    });

    section.appendChild(head);
    section.appendChild(row);
    elementList.appendChild(section);
  });

  // 提示文字也由 state 算出来
  if (shownElements === 0) {
    elementMessage.textContent = 'No element matches "' + searchText + '". Try "dot" or clear the box.';
  } else {
        // only mention the count while the person is searching
    elementMessage.textContent = searchText.trim() === ""
      ? ""
      : "Showing " + shownElements + " of " + elements.length + " elements";
  }
}
const searchInput = document.getElementById("element-search");

searchInput.addEventListener("input", function (event) {
  searchText = event.target.value;   // change the state
  render();                          // redraw the page
});
// matchesSearch: does this element's name or an alternate word for it contain the search text? Returns true or false.
function matchesSearch(el) {
  const words = (el.name + " " + (el.also || "")).toLowerCase();
  return words.includes(searchText.trim().toLowerCase());
}
document.getElementById("open-btn").addEventListener("click", function () {
  if (doorsOpen) return;   // ignore a second click while the doors are opening
  doorsOpen = true;
  render();
  const wait = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1400;
  setTimeout(function () {
    screen = "home";
    doorsOpen = false;
    render();
  }, wait);
});

document.getElementById("back-btn").addEventListener("click", function () {
  selectedMood = null;
  screen = "elements";
  render();
});
document.getElementById("mood-back").addEventListener("click", function () {
  selectedMood = null;
  screen = "detail";
  render();
});
document.getElementById("nav-closet").addEventListener("click", function (event) {
  event.preventDefault();
  screen = "closet";
  render();
  window.scrollTo(0, 0);
});

document.getElementById("nav-home").addEventListener("click", function (event) {
  event.preventDefault();
  screen = "home";
  render();
});

document.getElementById("nav-explore").addEventListener("click", function (event) {
  event.preventDefault();
  screen = "elements";
  render();
  window.scrollTo(0, 0);
});

document.getElementById("home-see-all").addEventListener("click", function (event) {
  event.preventDefault();
  screen = "elements";
  render();
  window.scrollTo(0, 0);
});

document.getElementById("home-closet").addEventListener("click", function () {
  screen = "closet";
  render();
  window.scrollTo(0, 0);
});
document.getElementById("explore-back").addEventListener("click", function () {
  screen = "home";
  render();
  window.scrollTo(0, 0);
});

document.getElementById("closet-back").addEventListener("click", function () {
  screen = "home";
  render();
  window.scrollTo(0, 0);
});
// ---------- Warm-up ----------
let warmupPath = null; // "dress", "outfit", or "both"

function renderWarmupSetup() {
  const root = document.getElementById("warmup-root");
  root.innerHTML = "";

  const title = document.createElement("h2");
  title.className = "warmup-title";
  title.textContent = "Before we start";
  root.appendChild(title);

  const q = document.createElement("p");
  q.className = "warmup-question";
  q.textContent = warmupSetup.question;
  root.appendChild(q);

  const hint = document.createElement("p");
  hint.className = "warmup-hint";
  hint.textContent = warmupSetup.hint;
  root.appendChild(hint);

  const row = document.createElement("div");
  row.className = "warmup-choices";

  warmupSetup.options.forEach(function (opt) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "warmup-choice";
    card.innerHTML = opt.art();
    const label = document.createElement("span");
    label.textContent = opt.label;
    card.appendChild(label);
    card.addEventListener("click", function () {
      startWarmup(opt.key);
    });
    row.appendChild(card);
  });
  root.appendChild(row);

  const both = document.createElement("button");
  both.type = "button";
  both.className = "warmup-both";
  both.textContent = warmupSetup.bothLabel;
  both.addEventListener("click", function () {
    startWarmup("both");
  });
  root.appendChild(both);
}

let warmupRound = 0;
let warmupAnswers = [];

function startWarmup(path) {
  warmupPath = path;
  warmupRound = 0;
  warmupAnswers = [];
  renderWarmupRound();
  window.scrollTo(0, 0);
}

// Which garment to draw in round i ("both" alternates dress / outfit)
function warmupKind(i) {
  if (warmupPath === "dress") return "dress";
  if (warmupPath === "outfit") return "outfit";
  return i % 2 === 0 ? "dress" : "outfit";
}

function renderWarmupRound(chosenKey) {
  const root = document.getElementById("warmup-root");
  root.innerHTML = "";

  if (warmupRound >= warmupRounds.length) {
    renderWarmupDone();
    return;
  }

  const round = warmupRounds[warmupRound];
  const kind = warmupKind(warmupRound);

  const dots = document.createElement("div");
  dots.className = "warmup-dots";
  warmupRounds.forEach(function (r, i) {
    const dot = document.createElement("div");
    dot.className = "warmup-dot";
    if (i < warmupRound) dot.classList.add("done");
    if (i === warmupRound) dot.classList.add("now");
    dots.appendChild(dot);
  });
  root.appendChild(dots);

  const q = document.createElement("p");
  q.className = "warmup-question";
  q.textContent = "Which one pulls you in more?";
  root.appendChild(q);

  const row = document.createElement("div");
  row.className = "warmup-choices";
  round.options.forEach(function (opt) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "warmup-choice";
    card.setAttribute("aria-label", opt.label);
    card.innerHTML = opt.art(kind);
    const label = document.createElement("span");
    label.textContent = opt.label;
    card.appendChild(label);
        card.addEventListener("click", function () {
      answerWarmup(round, opt.key, []);
    });
    row.appendChild(card);
  });
  root.appendChild(row);

  const neither = document.createElement("button");
  neither.type = "button";
  neither.className = "warmup-both";
  neither.textContent = "Neither";
  neither.addEventListener("click", function () {
    answerWarmup(round, null, []);
  });
  root.appendChild(neither);
}


function answerWarmup(round, choiceKey, reasons) {
  warmupAnswers.push({ round: round.id, choice: choiceKey, reasons: reasons });
  warmupRound++;
  renderWarmupRound();
  window.scrollTo(0, 0);
}

function renderWarmupDone() {
  const root = document.getElementById("warmup-root");
  root.innerHTML = "";

  // keep this result so it survives a refresh (and can be compared next month)
  const history = JSON.parse(localStorage.getItem("warmupHistory") || "[]");
  history.push({
    date: new Date().toISOString(),
    path: warmupPath,
    answers: warmupAnswers
  });
  localStorage.setItem("warmupHistory", JSON.stringify(history));

  const title = document.createElement("h2");
  title.className = "warmup-title";
  title.textContent = "Your warm-up snapshot";
  root.appendChild(title);

  const sub = document.createElement("p");
  sub.className = "warmup-hint";
  sub.textContent = "Based on the six choices you just made.";
  root.appendChild(sub);

  const list = document.createElement("div");
  list.className = "warmup-results";

  warmupRounds.forEach(function (round) {
    const answer = warmupAnswers.find(function (a) { return a.round === round.id; });
    const opt = answer && answer.choice
      ? round.options.find(function (o) { return o.key === answer.choice; })
      : null;

    const card = document.createElement("div");
    card.className = "warmup-result";

    const dim = document.createElement("p");
    dim.className = "warmup-result-dim";
    dim.textContent = round.name;
    card.appendChild(dim);

    const pick = document.createElement("p");
    pick.className = "warmup-result-pick";
    pick.textContent = opt ? opt.label : "No clear pull";
    card.appendChild(pick);

    const line = document.createElement("p");
    line.className = "warmup-result-line";
    line.textContent = opt ? warmupResultText[round.id][opt.key] : warmupResultText.none;
    card.appendChild(line);

    list.appendChild(card);
  });
  root.appendChild(list);

  const note = document.createElement("p");
  note.className = "warmup-hint warmup-note";
  note.textContent = "This is a snapshot, not a verdict. Taste shifts, so try it again in a month.";
  root.appendChild(note);

  const actions = document.createElement("div");
  actions.className = "warmup-actions";

  const toStyle = document.createElement("button");
  toStyle.type = "button";
  toStyle.className = "warmup-next";
  toStyle.textContent = "Go to Your style";
  toStyle.addEventListener("click", function () {
    openStyleScreen();
  });
  actions.appendChild(toStyle);

  const again = document.createElement("button");
  again.type = "button";
  again.className = "warmup-both";
  again.textContent = "Take it again";
  again.addEventListener("click", function () {
    renderWarmupSetup();
    window.scrollTo(0, 0);
  });
  actions.appendChild(again);

  root.appendChild(actions);
}

document.getElementById("home-warmup").addEventListener("click", function () {
  screen = "warmup";
  renderWarmupSetup();
  render();
  window.scrollTo(0, 0);
});

document.getElementById("warmup-back").addEventListener("click", function () {
  screen = "home";
  render();
  window.scrollTo(0, 0);
});
// ---------- Your style ----------
function openStyleScreen() {
  document.getElementById("style-closet-text").textContent =
    savedLooks.length === 0
      ? "Nothing saved yet. Save looks you keep coming back to."
      : savedLooks.length + (savedLooks.length === 1 ? " look" : " looks") + " in your closet.";

  // show the latest warm-up snapshot, if there is one
  const history = JSON.parse(localStorage.getItem("warmupHistory") || "[]");
  const warmupText = document.getElementById("style-warmup-text");
  const warmupBtn = document.getElementById("style-warmup-btn");

  if (history.length === 0) {
    warmupText.textContent = "Take the one-minute warm-up to see your first snapshot.";
    warmupBtn.textContent = "Take the warm-up";
  } else {
    const last = history[history.length - 1];
    const picks = warmupRounds.map(function (round) {
      const answer = last.answers.find(function (a) { return a.round === round.id; });
      const opt = answer && answer.choice
        ? round.options.find(function (o) { return o.key === answer.choice; })
        : null;
      return round.name + ": " + (opt ? opt.label : "no clear pull");
    });
    warmupText.textContent =
      "Last taken " + new Date(last.date).toLocaleDateString() + ". " + picks.join(" · ");
    warmupBtn.textContent = "Take it again";
  }

  screen = "style";
  render();
  window.scrollTo(0, 0);
}

document.getElementById("nav-style").addEventListener("click", function (event) {
  event.preventDefault();
  openStyleScreen();
});

document.getElementById("style-back").addEventListener("click", function () {
  screen = "home";
  render();
  window.scrollTo(0, 0);
});

document.getElementById("style-warmup-btn").addEventListener("click", function () {
  screen = "warmup";
  renderWarmupSetup();
  render();
  window.scrollTo(0, 0);
});

document.getElementById("style-closet-btn").addEventListener("click", function () {
  screen = "closet";
  render();
  window.scrollTo(0, 0);
});
render();