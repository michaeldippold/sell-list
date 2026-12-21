# sell-list

A small, temporary site listing the games Michael is selling before a move. Michael sends the
link to people who ask what's for sale. Claude writes all the code and handles updates.

- Live: https://michaeldippold.github.io/sell-list/
- Hosting: GitHub Pages, from the root of `main`. Pushing to `main` publishes, usually in about a minute.
- Plain HTML/CSS/JS with no build step or dependencies. Open `index.html` in a browser to preview.

**This repo is public**, including this file and code comments. Don't commit private notes,
contact details, or minimum prices.

## Files

- `games.js`: all the game data. Day-to-day updates happen here only.
- `index.html`: the intro blurb and page skeleton.
- `app.js`: rendering, search, sorting, photo lightbox.
- `style.css`: dark navy theme with blue/purple accents.
- `images/`: `me.jpg` plus game photos.

## Updating games.js

Fields are documented at the top of the file. Common changes:

- Sold or on hold: set `status` to `"sold"` or `"pending"`. Don't delete sold games; they are
  hidden unless a visitor ticks "Show sold".
- Price: a plain number. The page adds "$" and "OBO". `null` shows "Make an offer".
- `sealed: true` is only for listings where everything is still in shrink.
- `section`: `"big"` (Kickstarter / all-in) or `"small"` (standalone).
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
- Only one photo per game is supported today. If Michael sends close-ups, add a small gallery.

## Already decided

- The Marvel "Undaunted" sets are Unmatched, "El Dorado" is The Quest for El Dorado, and
  "the boss fight one" is Primal: The Awakening.
- The Final Girl Krampus add-on is listed separately from the Final Girl bundle.
- Cartographers and Cartographers Heroes are separate listings.
- The intro copy is fine for now. Michael will do a final edit later.

## Still open (as of 2026-12-20)

To be settled during the photo session. Remove items as they are resolved.

- Prices for every game with `price: null`.
- Contents for The Lord of the Rings: The Card Game and Euthia.
- Condition for every game, and whether to list Euthia at all.
- Arkham Horror: which edition?
- On Mars and Wingspan: which expansion?
- Terraforming Mars: is Prelude included?
- Honey Buzz: deluxe or base?
- Everdell: is it definitely Bellfaire?
- Frosthaven, Escape the Dark Castle, Pagan: list the accessories and extras.
- Whether to add contact instructions to the page.
