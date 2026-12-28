# AFTER SWEAT — V8 storefront source

This is the exact static web source of the deployed V8 design, with all local product imagery, campaign photography, four MP4 films, fonts, CSS and JavaScript.

## Local preview
1. Extract this archive into a new folder.
2. Open that folder as the project in Claude Code.
3. In its terminal, run `python3 -m http.server 8000` (or `python -m http.server 8000` on Windows).
4. Open http://localhost:8000/ in your browser.

Use an HTTP server rather than double-clicking the HTML files: the original code uses root-relative asset paths and navigation. No dependency installation or build step is required.

## Files
- index.html — homepage; original approved static hero, silver bag in three views, editorial films and odor technology story.
- product.html — product selection, three colors, gallery, bundle and monthly refill option.
- technology.html — odor absorber technology and material story.
- refills.html — monthly refill plan.
- checkout.html — demo order review.
- style.css — entire responsive visual design system.
- app.js — product selectors, persistent local cart and pricing logic.
- films.js — lazy-loading and video controls.
- assets/ — all visual assets used by this version.

## Key requirements to preserve
- Do not change the approved product silhouette, front branding, finishes, black drawstring or metal tips, or the original homepage hero, unless the owner requests it.
- Homepage: fashion-led, no bundle promotion or color selection; technology overview shows the three views of the same silver bag.
- Product: $69 per bag, any three bags for $150, optional monthly odor absorber plan $18 per patch per month.
- Odor absorber: proposed activated carbon, zeolite and cyclodextrin blend. Avoid unvalidated claims of complete odor elimination, waterproofing, antimicrobial performance or guaranteed monthly duration.
- The cart is a working browser-local preview, not a payment backend. Checkout, subscriptions, shipping and taxes must be connected and tested before real transactions.
- Deploy the extracted directory as a static website at its domain root.

Source commit: a867123904ebe7ad46c636176db9d9cafe56585c.

## Homepage hero (27 Dec 2026)
- index.html now opens with a full-screen film hero: `hero.css`, `hero.js`, `assets/hero-film.mp4` (desktop) and `assets/hero-film-9x16.mp4` (phones).
- The brand name is set in Oswald across the full width; `hero.js` fits it to the width and picks the film cut.
- The site header follows the hero and sticks to the top once the hero has scrolled away.
- The previous V8 hero markup is kept, commented out, inside index.html, and its CSS is untouched in style.css, so it can be restored.

## RESET. patch page (27 Dec 2026)
- refills.html is now the RESET. odor control patch page: `reset.css`, `reset.js`, `assets/reset-pouch.webp` (pack cut out of its background), `assets/reset-product.webp` (original product photo) and `assets/reset-inside.webp`.
- Dark hero by default; adding the class `rs-light` to <body> gives the light hero.
- Copy, price and the cautious performance wording are unchanged from V8. The previous page is in git history (commit 8984178).
- The cart thumbnail for the refill now uses the new pack image.

## Homepage section 2 (27 Dec 2026)
- The second home section is now `<section class="s2 s2-a">`: `s2.css`, `s2.js`, `assets/reset-explainer.mp4`, the three material cut-outs `assets/ing-*.webp` and `assets/bag-silver-thumb.webp`.
- It replaces THE TECHNOLOGY section, which is saved in `archive/home-technology-section.html` and still lives on technology.html.
- The black header bar after the hero is hidden on the home page by a rule at the end of `s2.css` (it stays in the page because the cart needs it).
- The hero button and the "Get both" button are white; the two product boxes turn white on hover, press and once added. Clicking a box adds that product and opens the cart.

## Home menu that follows the scroll (27 Dec 2026)
- `dock.css` + `dock.js`: as the page scrolls, the big AFTER SWEAT name in the hero shrinks into a black bar at the top (name in the middle, Shop / Technology left, Refills / Bag right). The bar stays for the whole page; Bag opens the cart.
- Look 1 of three was chosen (`<body class="dk-a">`); `dk-b` (glass pill) and `dk-c` (no bar) remain in `dock.css`.
- To remove it: delete the two tags for dock.css / dock.js in index.html; the hero then shows its name as before.

## Home ending (27 Dec 2026)
- `<footer class="ft">` with `ft.css`, `ft.js` and `assets/ft-girl-photo.webp`: light ending with the model in the AFTER SWEAT cap as background and the name written across her; the page slides up and uncovers it (the footer is sticky at the bottom, the page has a higher z-index).
- The previous footer is saved in `archive/home-footer.html`. The other pages still use the old footer.

## Home section 3 on phones (27 Dec 2026)
- `<section class="s3">` with `s3.css`, `s3.js`, `assets/s3-girl.webp`: on phones only, it replaces the NOT YOUR DIRTY SECRET films section — her photo on its wall colour, and the list of what the bag does shown one line at a time, large, with a button that stays in place.
- On computers: `<section class="d3 d3-b">` with `d3.css`, `d3.js` — her photo whole on the left and the same lines shown one at a time, very large. The previous films section is saved in `archive/home-campaign-section.html`.

## Home page shortened (27 Dec 2026)
- The five sections that followed section 3 were taken off the home page and saved in `archive/home-lower-sections.html`. The home page is now: hero, RESET. section, section 3, ending. A bag section and reviews are planned next.

## Inside photos replaced (27 Dec 2026)
- `assets/silver-inside.webp`, `midnight-inside.webp`, `rose-inside.webp` now show the new inside shots with the RESET. patch in its mesh sleeve (cut out of their background). The previous ones are in `archive/assets/*-inside-v1.webp`.

## Top line on computers (28 Dec 2026)
- On computers the menu bar keeps the hero's exact positions (tagline left, Shop / Technology / Refills / Bag right) at every scroll position; the big name shrinks into the middle of it and the black background fades in. The rule block is at the end of `dock.css`; removing it restores the earlier bar (name in the middle, two links each side).

## Home bag section (27 Dec 2026)
- `<section class="b4 b4-a">` with `b4.css`, `b4.js` and `assets/bag-{silver,midnight,rose}-{front,back,inside}.webp`: the bag on a white screen, changing view by itself, colour buttons, $69 / 3 for $150, and a button that adds the chosen colour to the cart. To remove it, delete the section and the two tags for b4.css / b4.js.

## Home scroll effects (27 Dec 2026)
- `fx.css` + `fx.js`, mode chosen with `data-fx` on `<body>`: `h` (live) = only the opening section is climbed over by the next one, the rest scroll normally, and the ending is uncovered from underneath as before; `a` = every section climbs over the previous one (tried live, then dropped); `d` = climbing plus content animating in (tried live, then dropped); `b` = each section waits underneath; `c` = animations only. Removing the two tags for fx.css / fx.js gives the plain scroll back.


## Patch page: film beside "One patch. Every month."

The film in the `.rs-plan-film` block of `refills.html` is now `assets/film-reset-application.mp4` (poster `film-reset-application.webp`). To go back, point the `<video>` in `refills.html` and the background in `reset.css` (`.rs-plan-film`) at `assets/film-patch.mp4` / `film-patch.webp` again; those files are still in `assets/`. The same swap was made in the `.refill-offer` block of `product.html` (`data-src` and `poster` on the `<video>`); point them back the same way.


## Product page: "Not a perfume." section removed

The `odor-intro` section (sachet photo, "NOT A PERFUME.", "Explore the technology") was taken off `product.html`. Its markup is saved in `archive/product-not-a-perfume-section.html`; its styles (`.odor-intro`, `.odor-photo`, `.odor-copy`) are still in `style.css` and the photo is still in `assets/odor-sachet.webp`. To bring it back, paste the saved markup into `product.html` just before `<section class="odor-story">` (right after the benefit band).


## Product page: benefit band and "The workout. Not the smell." removed

The `benefit-band` row (Separate / Capture / Carry) and the `odor-story` section (In the car / In your gym bag / Inside AFTER SWEAT) were taken off `product.html`. Their markup is saved together in `archive/product-benefit-band-and-workout-section.html`; the styles are still in `style.css`. To bring either back, paste its markup into `product.html` just before `<section class="refill-offer">` (band first, then the section).


## Every page ends like the home page; product page closes with the "Not your dirty secret" section (28 Dec 2026)

- `product.html`, `technology.html`, `refills.html` and `checkout.html` now end with the same `<footer class="ft">` as the home page (cap photo, name across her, uncovered from underneath). Each of those pages loads `/ft.css` and `/ft.js`, and its `<main>` has the class `ft-over`. The previous dark footer is saved in `archive/pages-footer.html`; to go back, put it in place of `<footer class="ft">…</footer>` and remove `ft-over`.
- On `product.html` the closing block "DIRTY NEVER LOOKED THIS GOOD." was replaced by the home page's section 3 (`.s3` on phones, `.d3.d3-b` on computers; `/s3.css`, `/d3.css`, `/s3.js`, `/d3.js`). Its button there reads "Choose your color" and goes to `#design`, as the old block's button did. The old block is saved in `archive/product-end-cta.html`.
- On `refills.html` the fixed buy bar slides away when the ending is uncovered (`.rs-bar.end`, set in `reset.js`).


## Technology page rebuilt (28 Dec 2026)

`technology.html` was rebuilt with the current photos and films, under the technology name TRI-CAPTURE MATRIX. Look 1 of 3 ("lab", dark) was chosen; it is switched on by `data-s2="a"` on `<body>`. Styles are in `tech.css`, the script in `tech.js`. The two looks not chosen are still in `tech.css` (`data-s2="b"` paper, `data-s2="c"` pinned pack); their names were ODORLOCK C3 and RESET CORE 3. The previous page is saved whole in `archive/technology-v1.html`; to go back, copy it over `technology.html`.
