# sell-list

A small, temporary site listing the games Michael is selling before a move. Michael sends the
link to people who ask what's for sale. Claude writes all the code and handles updates.

- Live: https://michaeldippold.github.io/sell-list/
- Hosting: GitHub Pages, from the root of `main`. Pushing to `main` publishes, usually in about a minute.
- Plain HTML/CSS/JS with no build step or dependencies. Open `index.html` in a browser to preview.

**This repo is public**, including this file and code comments. Don't commit private notes,
contact details, or minimum prices.

## Files

- `games.js`: all the game data, plus `CONTACT` (how buyers reach Michael). Day-to-day updates happen here only.
- `index.html`: the intro blurb, "How it works" steps and page skeleton.
- `app.js`: rendering, search, sorting, photo lightbox.
- `style.css`: dark navy theme with blue/purple accents.
- `images/`: `me.jpg` plus game photos.

## Updating games.js

Fields are documented at the top of the file. Common changes:

- Sold or on hold: set `status` to `"sold"` or `"pending"`. Don't delete sold games; they are
  hidden unless a visitor ticks "Show sold".
- Price: a plain number. The page adds "$" and "OBO". `null` shows "Make an offer".
- `sealed: true` is only for listings where everything is still in shrink.
- `section`: `"big"` (Kickstarter / all-in) or `"small"` (standalone), or `"extra"` (expansions
  without a base game, accessories, puzzles).
- `contentsConfirmed`: tracking only, not shown. Set to `true` once Michael has checked the
  contents. Standalone entries don't have this field yet.
- Update `LAST_UPDATED` with every content change.

Contents and condition are not final until Michael confirms them. Ask rather than guess: these
are real listings that buyers rely on.

## Photos

Michael is photographing every game, sealed ones included, on a grey table with a wooden
backdrop, so the listings look like things actually owned. Don't use stock or publisher images.

- Match each photo to its game, and ask about any that are unclear.
- Shrink before committing (about 1200px on the long side, JPEG) and strip metadata, since
  phone photos can contain GPS location. Never commit the originals.
- Name files in kebab-case after the game, e.g. `images/rising-sun.jpg`, then set `image`.
- Extra photos of the same game go in `moreImages`; they show small under the main photo.
- Everything photographed gets a listing, even stray extras and non-games.

## Already decided

- The Marvel "Undaunted" sets are Unmatched, "El Dorado" is The Quest for El Dorado, and
  "the boss fight one" is Primal: The Awakening.
- The Final Girl Krampus add-on is listed separately from the Final Girl bundle.
- Cartographers and Cartographers Heroes are separate listings.
- Buyers message Michael for everything: questions, price and pickup time. Keep pickup
  details (where, and who will be there) off the page and out of this repo. He sends those
  privately once a pickup is agreed.
- Contact is a Google Form in Michael's account, set up in `CONTACT` in `games.js`. Responses are
  emailed to him. If the "Which games" question is deleted and remade, `gameField` must be updated.

## Still open (as of 2026-12-20)

To be settled during the photo session. Remove items as they are resolved.

- Prices for every game with `price: null`.
- Condition for every game, including what exactly is damaged on Euthia.
- Final Girl: is the core box inside the Season 1 Big Box? The Series 2 box says it needs one.
- Still no photo: Guards of Atlantis II, Nemesis, Frosthaven, Cartographers, Nemo's War.
- Terraforming Mars: is Prelude included?
- Honey Buzz: deluxe or base?
- Frosthaven: list the accessories.
- Root RPG: what is the illustrated piece at the back left?
