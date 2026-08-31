# Cummins Professional Painting

Static marketing site for Cummins Professional Painting (Kenton, OH / Hardin County). Plain
HTML/CSS/JS, no build step.

This build intentionally uses a different layout and visual system than the sibling sites in
this repo — a paint-swatch/paint-chip motif (Fraunces serif + Work Sans, a full-screen overlay
nav instead of a dropdown, a chip-card service grid, a horizontal process timeline, and a bold
barn-red contact panel) rather than the numbered-service-row template used elsewhere.

## Local preview

```bash
python3 -m http.server 8957
```

Then open http://localhost:8957

## Contact info

- **Phone:** `(419) 674-8398` — confirmed by Kyle, wired into `tel:` links throughout
  (header, hero, nav overlay, contact section, footer). No phone number was found in any public
  directory during research (OhioBiz, Yelp, Angi, YellowPages, BBB, alpha-painting.com all lack
  one, or the business isn't listed at all on some), so this came directly from Kyle rather than
  a listing.
- **Address:** 10976 Township Rd 115, Kenton, OH 43326 — consistent across OhioBiz, Zillow, and
  directory listings, but not yet confirmed by Kyle directly.
- **Owner:** One Yelp review snippet for painters near Kenton mentions someone named "Bob"
  painting three bedrooms — possibly the owner, but not confirmed to belong to this specific
  business rather than another nearby listing. Not used in site copy; worth asking on the call.
- **Email:** `Cumminsb2983@gmail.com` — confirmed by Kyle, wired as a `mailto:` link in the
  contact section.

## Services

The six services listed (interior painting, exterior painting, barn & outbuilding painting,
cabinet refinishing, deck & fence staining, drywall repair) are a reasonable set for a rural
Hardin County painter — the "Barn & Outbuilding Painting" entry is an educated guess based on the
area being agricultural, not confirmed. Verify the real service list on the call.

## Logo

No real logo was found. `assets/logo.svg` is a hand-built mark — a barn-red brushstroke "C" with
a gold paint drip, on a cream circle. Swap in the real logo if one exists:

1. Save the real file as `assets/logo.png` (or re-export as `assets/logo.svg`).
2. Update the `src="assets/logo.svg"` references in `index.html` (header, footer, and the
   `<link rel="icon">` favicon tag).

## Contact form

The estimate request form posts to Formspree. Before it will actually send email, replace
`YOUR_FORM_ID` in the form's `action` attribute in `index.html` with a real Formspree form ID
(sign up free at https://formspree.io).

## Deploy

Static site — deploys to Vercel, Netlify, or GitHub Pages with zero configuration.
