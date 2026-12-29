# Rahla: design system

Direction: real photographs, flat shapes, history as flash cards. No 3D and no generated images.

## Logo
A solid camel with a round node on its back and an arched door under its body. One flat colour, never outlined, tilted or mirrored, 16 px minimum. Files: `logo.svg`, `icon.svg`.

## Colour
| Token | Value | Role |
|---|---|---|
| dune | #D99C55 | Large fields, land |
| nila | #1E2C5C | Text on pale, panels, robes |
| lime | #F7EAD0 | Page ground, text on dark |
| stone | #8A5238 | Second-script names, dates |
| lamp | #FFD27A | The open history node, dates on dark |
| green | #6F7A44 | Plants only, never interface |
| deep | #121B3D | Night ground, control backing |

Text contrast is at least 4.5:1. No second theme, no rainbow scales, no gradients on type.

## Type
Reem Kufi 600/700 for names and titles; Readex Pro 400/500 for reading. Both cover Latin and Arabic.
Sizes: 13, 14, 16, 18, 20, 22, 24, 32, 50, 60, then the opening name (58 to 124 px). Arabic is never letter-spaced.

## Space and shape
4 px base. Side gutter 16 px on phones, 5vw on wide screens. Square corners everywhere. No shadows on interface.
Touch targets are at least 44 px.

## Components
- Flash card: a button with two faces. Front: date, region, question. Back: the answer. It turns with a flat scaleX of 165 ms each way.
- History node: ring = unread, filled dune = read, larger lamp = open.
- Map: flat region shapes with 13 numbered links. West is always on the left, in Arabic too.
- Region: full-width photo with caption and credit, name in two scripts, one line, then its cards.
- Focus: 3 px outline, 3 px offset.

## Photographs
Openly licensed or public domain, credited beside the photo and in CREDITS.md. Crop only.

## History cards
One question, one answer of up to three short sentences, one named source. Say so when historians disagree.
