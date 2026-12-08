# Elemode
*Formerly "A Second Pair of Eyes."*

A mobile learning experience that helps young adults (18–30) build their own
aesthetic judgment — learning to see and shape their personal style, one
element at a time.

## 🎨 Mockups

Most up-to-date mockups (Figma): [View the mockups](https://www.figma.com/design/UeViHRMMMt485MUjagHG79/Irena_LandingPage?node-id=57-317&t=HFPB6aBDMUlaw7d4-1)

## Project Log

### Week 12 — 2026-12-07 (redesign, in progress)

**Main user story:** As a young adult learning about style, I want to find a style element and see how it can look in different moods so that I can understand one element in many styles.
**Live page:** [add the GitHub Pages link once the `redesign` branch is merged into `main`]

**What changed since Week 11, and why:**
- **Look and entrance.** A classmate said my pink palette felt old-school and suggested an opening where you enter a wardrobe. I changed the palette and added a wardrobe-door entrance screen.
- **From collecting to practising.** My first version was close to a Pinterest board of saved images. I rebuilt the site around a loop: Look, Practice, Understand, Apply.
- **Screens instead of one long page.** The page now shows one screen at a time (intro, home, elements, detail, mood, closet, warm-up, Your style) from one `screen` variable and `render()`.
- **Warm-up.** Six quick choices (temperature, intensity, complexity, surface, silhouette, mood) end in a results page of six cards. Results are saved in `localStorage` as `warmupHistory`.
- **Navigation.** Removed the "Coming soon" links; every nav link and every page now has a way back.

**Decisions that were mine:** keep the text label visible under every warm-up card; remove the "what drew you to it?" reason chips because the labels already say it; show six dimension cards with no style-name labels, worded as a snapshot, not a verdict; change the colours; the theme "find your own style, don't just collect images".

**Still unfinished:** only Polka Dot has mood content; inspiration boards use colour placeholder tiles, not real photos; warm-up round 6 photos are placeholders; Your style does not yet show saved warm-up results; no monthly retest or then-vs-now comparison; dead code from the removed reason chips is still in `script.js`.

**AI use:** I used Claude to explain where each piece of code should go, to draft the warm-up code (`warmup.js` with the drawn garments, and the warm-up and results functions in `script.js`) and the CSS, and to draft the slides. I told Claude my ideas in Chinese and it helped me write the English text. The design decisions above were mine. I tested each step in the browser, and I fixed the places where CSS or code ended up in the wrong place (for example a CSS block pasted in the middle of a rule).

### Week 11 — 2026-11-29

**Main user story:** As a young adult learning about style, I want to find a style element and see how it can look in different moods so that I can understand one element in many styles.

**Punch list**
Must-ship:
- [x] Add a clear "Explore" section with four equal entry cards: Styles, Look of the Day, Outfit Advisor (coming soon), My Profile (coming soon)
- [x] Link the "Look of the Day" card to daily.html, and add a "Back to home" link on daily.html
- [x] Make the nav links (Home, Explore, Closet, Me) go to real places (finished in the Week 12 redesign: every nav link now opens a real screen)
- [x] Check the page at 375px and 1440px

Nice-to-have:
- [ ] Short intro line under each card so users know what it is

Cut:
- Clicking an element to open its own detail page: only Polka Dot has mood content, so a detail page for every element would be empty. Moved to next time.
- Building the Outfit Advisor and Profile pages: not enough time, so they show as "coming soon" cards.

**What my user test showed:** My tester said the page feels messy and crowded. That matches what I wanted: more separate entry points so the site feels more structured.
**Live page:** https://yh6425-art.github.io/f26-nyu-project-hu-irena/

**Punch list results**
- Must-ship items finished: the Explore section with four equal entry cards; the Look of the Day card links to daily.html and daily.html links back to the homepage; I checked the live page at 375px and 1440px and the layout held at both; the Console shows no issues.
- Items I cut, and why: clicking an element to open its own detail page, because only Polka Dot has mood content, so the other pages would be empty; building the Outfit Advisor and Profile pages, because I ran out of time, so they are labeled "Coming soon."

**What my user test showed:** My tester said the page feels messy and crowded. I also noticed that my Look of the Day page had no link from the homepage, so a user could not reach it. I added four equal cards so each part of the site has its own clear entry point, and a back link so users can return.

**What changed since my Week 4 mockup, and why (if anything):** I added a search bar, which I had not planned at first. It turned out to be necessary, because my whole idea starts from elements: the site is meant to be a library with many elements, and with that many a user needs a way to search. Many parts are still not separate pages yet: clicking an element to open its own page, the Outfit Advisor, and the Profile.

**The hardest problem this semester, and how I solved it:** The hardest part was not knowing exactly where my code should go, and sometimes not being able to hold on to the logic. For example, when I added new code to `render()` I pasted it in the wrong place twice, once inside an `else` block and once with a duplicated `if`. I solved it by checking which opening bracket each closing bracket matched in the editor, and by testing the page after each small step.

**What I'd build next if I had more time:** Click an element to open a detail page with its own moods, build the Outfit Advisor, and build a Profile with favorites and a closet.

**AI use:** I used Claude throughout the project. It helped me most with where each piece of code should go, and it explained what the code does. It also drafted code for me to use and edit: the `render()` function, the click and search handlers, the `matchesSearch` function, the Explore cards, and the first drafts of my log entries. I told Claude my ideas in Chinese and it helped me turn them into English. The decisions were mine: my main user story, choosing a search box for the `input` event, switching the mood cards from multi-select to single-select, what the four entry cards should be, what to cut, and running my own user test. I tested the page and fixed the places where code was pasted wrongly. I also rewrote the five mood descriptions in my own words.

### Week 10 — 2026-11-28

**Event Plan**
- **User story:** As a learner browsing many style elements, I want to type a word like "dot" and see only the matching elements so that I can find the one I want without scrolling through the whole list.
- **The event:** `input` on a search box above the element list. It fires on every keystroke, which fits because the user is typing to find something and the list should narrow as they type.
- **State:** `searchText`, a string that starts as `""` (empty, so every element shows). It is new and separate from my Week 9 `selectedMood`.
- **My function:** `matchesSearch(element)` answers the question "does this element's name contain the search text?" It takes one element from my `elements` array and returns `true` or `false`.

**What happened when I tried to break it:**
- At the start: all five element cards showed, and the line under them said "Showing 5 of 5 elements."
- Typing "dot": only Polka Dot stayed, and the line said "Showing 1 of 5 elements." The one card stretched across the full row, which is how my auto-fit grid works with a single item.
- Capital letters ("DOT"): the same result as "dot," only Polka Dot.
- A single letter ("d"): Polka Dot and Denim stayed, "Showing 2 of 5 elements." The search matches anywhere in the name, not only the start.
- No match ("xyz"): all the cards disappeared and the page said: No element matches "xyz". Try "dot" or clear the box. The mood cards below were not affected.
- Typing fast and deleting everything: the list came back to all five cards.
- Using the search box and the mood cards together: both kept working without affecting each other.
- Console: I did not open the Console, but the page showed no visible errors.
- One thing that does not work yet: clicking an element card does nothing, because I only built the search this week. Opening an element's detail view is my next step.

**What was hard, and what I tried:** I could not find the browser Console and did not know how to test my page. I tested by typing different things in the search box and checking what the page showed, and I used screenshots as my evidence.

**Question for Joey:** My homepage feels a bit crowded right now. Should I move each part (styles, daily challenge, outfit advisor, profile) into its own separate page that users click into, so the site is more structured?

**AI use:** I chose the event (an `input` search box) and the user story myself. I asked Claude to explain the assignment, check my plan, and draft the first version of the code, the `matchesSearch` function, and the log. I told Claude my ideas for the mood descriptions in my own words, and it helped me turn them into English. I tested the page and fixed where the code was pasted.

### Week 9 — 2026-11-15

**Render Plan**
- **User story:** As a learner exploring how one element can carry many styles, I want to tap a polka-dot mood and read more about it so that I can understand how each mood reads instead of just seeing its name.
- **State:** `selectedMood`, the name of the one mood the learner picked. It starts as `null` (nothing picked).
- **What changes it:** Clicking a mood card sets `selectedMood` to that mood. Clicking the same card again sets it back to `null`.
- **What render() draws:** The mood cards from `polkaDotStyles`, plus a detail panel under them for the picked mood.
- **The if inside the loop:** For each mood, `if` it equals `selectedMood`, the card gets the `selected` class.
- **What else render() works out:** A status line ("Pick a mood to see how it reads" or "Selected: Vintage") and the detail panel's text, both from `selectedMood`.

**What changed:** I made the Polka Dot mood cards on the homepage interactive. Clicking a card selects that mood. A `render()` function in `script.js` now draws all five cards from my `polkaDotStyles` array, adds the `selected` class to the one that matches `selectedMood`, draws a detail panel for it, and writes a status line ("Pick a mood to see how it reads." or "Selected: Vintage"). I added a `detail` field to each object in the array and a `#mood-detail` container in `index.html`.

**Patching vs. rendering:** In Week 8, my click handler changed the card class, the button class, the counter, and the feedback text one by one, and it even read the page (`classList.contains("is-hidden")`) to figure out what was open. Now the click handler only does two things: it updates `selectedMood` and calls `render()`. Because the highlight, the detail panel, and the status line are all drawn from the same variable each time, they can't disagree with each other.

**What was hard, and what I tried:** My first plan was multi-select with a "3 of 5 moods selected" count, and I built it. When I looked at the result, I realized it didn't match my user story: on the homepage a learner should pick one mood and then read more about it. The multi-select behavior belongs to my Week 8 Look of the Day page. I rewrote the Render Plan to single-select, changed `selectedMoods` (an array) to `selectedMood` (one value, starting at `null`), and moved the extra content into a detail panel. I also got confused about which page I was testing: `daily.html` and `index.html` look similar in the browser, and Safari hides the file name. I fixed it by checking the page title and which script file each page loads.

**What happened when I tried to break it:**
- At the start: the status line said "Pick a mood to see how it reads.", no card was highlighted, and there was no detail panel. [SELECTED]
- Normal use: I clicked Vintage and only Vintage was highlighted, the detail panel showed Vintage, and the status line said "Selected: Vintage". Clicking another card moved all three together.
- At the limit: I clicked the same card ten times and ended with [SELECTED or NOT SELECTED] and the status line matched.
- Random order: I clicked cards in random order and the highlight, detail panel, and status line always agreed. [SELECTED]
- Console: no red errors.

**What I learned or changed my mind about:** I used to think of the page as something I update after each click. Now I think of it as something I redraw from a variable. It also taught me to check my plan against my user story before coding: my first plan was the wrong interaction for this page.


**Next week's goal:** Add the style spotlight card from my Week 8 goal, and put the Look of the Day looks into an array so a new one can appear each round. 

**AI use:** I used Claude to explain the assignment, check my plan, and draft code. I made the interaction decisions (single-select, a detail panel, clicking again to deselect, a status line) and answered Claude's questions about them. 

### Week 8 — 2026-11-08

**State Plan**

- **User story:** As a learner building my eye for style, I want to look at a bold runway look and tap the parts that stand out to me — then read why they work — so that I actively practice noticing elements instead of just scrolling past.
- **What does the page remember?** `spottedCount` — how many standout details the learner has tapped.
- **What does it start at?** 0 (nothing tapped yet).
- **What changes it?** Clicking an aspect button (Element mix, Print mixing, Color clash, Statement accessories, Silhouette, Texture play). Tapping adds one; tapping again removes one — multi-select.
- **What does the user see?** The explanation card for each tapped aspect opens, and a progress line at the top changes with how many they've spotted.
- **What does the `if/else` decide?** It reads `spottedCount`: all six → "you're reading this like a stylist"; one or more → "nice eye, keep looking"; zero → "tap what stands out to you."

**What changed:** Added a "Look of the Day" page (daily.html + daily.js). It shows a bold runway look and lets the learner tap the parts that stand out; each tap reveals a short "why" card and updates a progress line.

**What was hard, and what I tried:** Getting the cards to start hidden. At first all six showed, because I hadn't written the `.is-hidden { display: none }` rule yet — the class was on the cards but the CSS wasn't acting on it until I added the rule.

**What happened when I tried to break it:** I reloaded (all hidden, prompt shows), toggled each on and off, and clicked all six then rapid-clicked. The count and feedback stayed correct, because each button checks its own card's state before changing spottedCount, so it can't go below 0 or above 6.

**What I learned or changed my mind about:** Changing a variable doesn't change the screen by itself — I also had to toggle a class and update the text. And a class does nothing until there's a CSS rule for it.

**Next week's goal:** Turn the Look of the Day into a rotating daily challenge — store several looks in an array (each with its own image and aspects) so a new one appears each round — and add a light reward for finishing, like a streak or "style points." Also add a **style spotlight card**: once the learner has explored a look, reveal a fun card that names its overall style (e.g. Bohemian) and introduces where it comes from and its history.

## 📝 Weekly Update

**Key changes this week**

- Added a data-driven "Polka Dot — one element, five moods" section to the
  landing page. Instead of hardcoding the style cards in HTML, I store them as
  a JavaScript array and generate the HTML with a loop.
- Styled the generated cards to match my Style Tile (cream cards, burgundy
  script headings, Lora body, 8-px spacing) so they fit the rest of the page.

**Challenges**

- Script placement: at first I put the `<script>` in the `<head>`, so it ran
  before the container existed and nothing appeared. Moving it to just before
  `</body>` fixed it, because the DOM is fully loaded by then.

**Questions**

- Now that I can generate content from data, how do I make the interface
  interactive — for example, making each mood card clickable so it opens that
  look, or adding hover/tap feedback? I'd like to understand the right way to
  add that behavior with JavaScript.

**Next week**

- Add images to the cards: extend each data object with an image field (e.g. a
  swatch for each mood) and render an `<img>` in the loop, so the cards show the
  pattern/fabric, not just text.

## 🧩 This Assignment — Data & Dynamic Rendering

**What data I'm displaying**
I'm showing the five style "moods" a single element (Polka Dot) can carry —
the core idea of my project, "one element, many styles." Each item in my array
is an object with two fields: `mood` (the style name) and `tagline` (a short
line describing how that look reads — e.g. the dot size or a detail). I chose
these two fields because, on this screen, the user needs to see _what_ the
style is and _why_ it reads that way.

**How my JavaScript builds the HTML**
The data lives in an array of objects in `script.js`. The script finds the
empty container (`#polka-styles`) with `getElementById`, then loops through the
array with `forEach`. For each mood it creates a card `<div>`, an `<h3>` for the
name and a `<p>` for the tagline, fills them with `textContent`, and appends the
h3 and p into the card and the card into the container. I used `forEach` rather
than a `for` loop because I only need to do the same thing to every item, and
`forEach` hands me each item directly without managing an index.

## Structure Audit — 2026-10-26

**Fixed today:**

- Confirmed every landing-page section exists, is visible (bordered), and
  matches the mockup's content and order.
- Verified in DevTools: fonts (Ephesis, Lora) load, script.js runs with no
  console errors, and no dead/struck-through CSS declarations.
- Wired nav links (Home, Explore, Closet) to real section ids so they scroll
  to the right block.

**Still missing (building before the layout assignment):**

- [ ] "Pick your element" and the element-detail view as their own pages
- [ ] Swatch images for the elements/moods (cards are text-only for now)
- [ ] "Me" nav link has no target yet (no profile section on the page)

**One thing I couldn't figure out:**

- How to add interactivity — e.g. making a mood card clickable so it opens that
  look. I'd like to learn the right way to do this with event listeners.

## Weekly Update — Week 7 (CSS Grid Layout)

**Key changes**

- Turned the page from a single stacked column into a real layout. Made `<main>`
  a grid for even vertical rhythm, and gridded the sections that are genuinely
  two-dimensional.
- "How it works" is three columns on desktop (one media query); "Browse by
  element" and the Polka Dot moods are auto-fit card grids; the nav is a Flexbox
  row (logo left, links right).

**Challenges**

- Remembering the media query must sit below the base rule, and that grid gap
  replaces the old section margins (otherwise spacing doubles up).

**Next week**

- Add a second breakpoint and refine spacing/hierarchy against the Style Tile.
