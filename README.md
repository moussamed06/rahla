# Rahla راحلة

https://rahla-mauritania.vercel.app

A journey around Mauritania in photographs, region by region, with its history told in flash cards. English, French and Arabic.

A rahla is a camel saddle. The word is one letter away from رحلة, "journey".

## Run it

Open `index.html`, or serve the folder:

    python3 -m http.server

On Vercel, import the repository and choose the "Other" preset with no build command.

## Files

| File | What it holds |
|---|---|
| `index.html`, `fr/index.html`, `ar/index.html` | The page in English, French and Arabic |
| `app.js` | Behaviour, shared by the three pages |
| `data.js` | All text: 13 stops, 30 history cards, photo credits, map outlines |
| `guidelines.html`, `ar/guidelines.html`, `DESIGN.md` | Visual guidelines |
| `logo.svg`, `icon.svg`, `icon-180.png` | The logo and the site icons |
| `tools/build-languages.js` | Rebuilds the French and Arabic pages from `index.html` |
| `img/` | Photographs, plus smaller `-s` versions for phones |
| `CREDITS.md` | Photo authors and licences, and history sources |

## Change the words

All text is in `data.js` as English, French, Arabic. After changing `index.html`, or the `ui` texts in `data.js`, run:

    node tools/build-languages.js

The two guidelines pages are edited by hand; change both.

## Add a history card

Add a line to `cards` in `data.js`, in date order: `stop` (0 to 12), `when`, `photo` (a name from `img/`, or null), `src`, `url`, `q` and `a`. A stop can also take `more`, the name of a second photo shown under its cards. `when`, `q` and `a` each take three texts: English, French, Arabic.

## Photos

The photographs belong to their authors and keep their own licences. See `CREDITS.md` before reusing them.
