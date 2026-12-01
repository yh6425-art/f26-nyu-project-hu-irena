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
  { name: "Gingham",   group: "Patterns", image: "images/gingham.jpg" },
  { name: "Floral",    group: "Patterns", image: "images/floral.jpg" },
  { name: "Polka Dot", group: "Patterns", image: "images/polka-dot.jpg", ready: true },
  { name: "Stripe",    group: "Patterns", image: "images/stripe.jpg" },
  { name: "Denim",     group: "Texture / Materials", image: "images/denim.jpg" },
  { name: "Knit",      group: "Texture / Materials", image: "images/knit.jpg" },
  { name: "Leather",   group: "Texture / Materials", image: "images/leather.jpg" },
  { name: "Silk",      group: "Texture / Materials", image: "images/silk.jpg" },
];

const elementList = document.getElementById("element-list");
const elementMessage = document.getElementById("element-message");

// searchText: 
let searchText = "";

// selectedMood: 
let selectedMood = null;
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
    hero.classList.toggle("open", doorsOpen);
  container.innerHTML = "";
  moodDetail.innerHTML = "";

  polkaDotStyles.forEach(function (style) {
    const card = document.createElement("div");
    card.className = "mood-card";

    if (style.mood === selectedMood) {
      card.classList.add("selected");
    }

    const name = document.createElement("h3");
    name.textContent = style.mood;
    const tag = document.createElement("p");
    tag.textContent = style.tagline;

    card.appendChild(name);
    card.appendChild(tag);
    container.appendChild(card);

    card.addEventListener("click", function () {
      if (selectedMood === style.mood) {
        selectedMood = null;          // 再点一次 → 取消
      } else {
        selectedMood = style.mood;    // 选这一个
      }
      render();
    });

    // 选中的这一张：同时画出详情区
    if (style.mood === selectedMood) {
      const dTitle = document.createElement("h3");
      dTitle.textContent = style.mood;
      const dText = document.createElement("p");
      dText.textContent = style.detail;
      moodDetail.appendChild(dTitle);
      moodDetail.appendChild(dText);
    }
  });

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

      card.appendChild(img);
      card.appendChild(label);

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
    elementMessage.textContent = "Showing " + shownElements + " of " + elements.length + " elements";
  }
}
const searchInput = document.getElementById("element-search");

searchInput.addEventListener("input", function (event) {
  searchText = event.target.value;   // change the state
  render();                          // redraw the page
});
// matchesSearch: does this element's name contain the search text? Returns true or false.
function matchesSearch(el) {
  return el.name.toLowerCase().includes(searchText.trim().toLowerCase());
}
document.getElementById("open-btn").addEventListener("click", function () {
  doorsOpen = true;
  render();
  const wait = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1100;
  setTimeout(function () {
    screen = "elements";
    doorsOpen = false;
    render();
  }, wait);
});

document.getElementById("back-btn").addEventListener("click", function () {
  selectedMood = null;
  screen = "elements";
  render();
});

document.getElementById("nav-home").addEventListener("click", function (event) {
  event.preventDefault();
  screen = "elements";
  render();
});
render();