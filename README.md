# Coastline Shine — demo car-detailing website

A practice website for a **made-up** San Diego mobile car-detailing business.
The business, reviews, phone number and email are all fictional, and the
booking form does **not** send anything anywhere.

## How to open it

Double-click `index.html`. It opens in your web browser. That's it:
no installs, no build step.

After you change a file, save it and **refresh** the browser (⌘ + R) to see the change.

## What each file does

| File | What it holds |
|------|---------------|
| `index.html` | All the words on the page, in order from top to bottom |
| `css/styles.css` | The look: colors, sizes, spacing, phone layout |
| `js/script.js` | The phone menu, before/after sliders and demo form |
| `images/` | The pictures |

In `index.html`, search (⌘ + F) for:
- **`✏️ EDIT`** for text you can change
- **`🖼️ PICTURE`** for pictures you can swap

## Change the business name

In `index.html`, search for `Coastline` and change it in these places:
1. The `<title>` near the top (the browser-tab name)
2. The logo: `Coastline<span class="logo-accent">Shine</span>`.
   The part inside the `<span>` shows in the brand color.
3. The footer near the bottom
4. The demo bar at the very top (delete the whole `<div class="demo-bar">…</div>` for a real client)

## Change prices and services

In `index.html`, find the `SERVICES & PRICES` section. Each service is one
`<article class="price-card">` block. Change the name in `<h3>`, the price in
`<p class="price">` and the bullet points in the `<li>` lines.

- **Add a service:** copy a whole `<article> … </article>` block and paste it below another one.
- **Remove a service:** delete its whole block.
- Also update the **drop-down list** in the booking form (search for `<option>`), so it matches.

## Change the pictures

1. Put your photo in the `images` folder, e.g. `my-car.jpg`.
2. In `index.html`, find the `<img src="images/…">` you want to replace and change the file name:
   `src="images/my-car.jpg"`
3. Update the `alt="…"` text to describe the photo (helps blind visitors and Google).

Before/after pairs work best when both photos are taken from the same spot.
Landscape photos (wider than tall) fit best.

## Change the colors

Open `css/styles.css`. The very top has a list of colors like:

```css
--color-primary: #0ea5e9;   /* buttons and links */
--color-accent:  #f59e0b;   /* stars and "Most Popular" tag */
--color-dark:    #0b1d33;   /* header, footer, dark sections */
```

Change a code and every matching part of the site updates. To find codes,
search Google for "color picker" and copy the code that starts with `#`.

## Change contact info, hours and service area

In `index.html`:
- **Phone & email:** search for `555-0142` and `example.com`. Change both the visible
  text *and* the part inside `href="…"` (`tel:+16195550142` and `mailto:…`).
- **Hours:** search for `Business Hours` and edit the table rows.
- **Service area:** search for `Service Area` and edit the `<li>` lines.
- **Reviews:** search for `CUSTOMER REVIEWS`. Only use real reviews from real customers on a real site.

## Making the booking form work for real (later)

Right now the form only shows a thank-you message. To actually receive requests,
you'd connect it to a form service (such as Formspree or Netlify Forms) that emails
you the answers. That's a good next lesson. Don't do it while the site is still a demo.
