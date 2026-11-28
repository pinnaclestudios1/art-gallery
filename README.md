# Galerie Solenne: a 3D art gallery website

A five-floor 3D gallery for a contemporary art gallery client. Visitors ride an art-deco lift between floors; each floor is its own page.

> **"Galerie Solenne" is a placeholder name.** Artists, artworks, events and figures marked `SAMPLE` in `src/content.js` are placeholders too. The **Learn** content (art history and theory) is factual.

| Floor | Page | What's there |
|---|---|---|
| **G · The Foyer** | `/` | The gallery name sculpted in 3D on a mirror floor; a small glowing **gallery light** sits as the dot of the "i". About the gallery, floor guide. |
| **1 · Current Exhibition** | `/exhibition` | *Form & Light*: seven sculptures on plinths, each with a museum wall label (artist, title, year, medium, size), curator's note, "Look for" tips and an **Enquire** button. |
| **2 · The Painting Hall** | `/collection`, `/collection/<slug>` | Gilded frames. Select a painting to read about the work, its technique and how to look at it. |
| **3 · The Learning Rotunda** | `/learn`, `/learn/<lesson>` | Six short lessons, each with a 3D installation and a full illustrated note: the elements of art, a short history of Western art, six movements, colour theory (with a colour wheel), how to look at art, and four big theories of what art is. |
| **R · The Roof Terrace** | `/visit` | Opening hours, address, upcoming events, FAQ and an enquiry form. |

**The gallery light** guides visitors floor by floor with short notes. Tap it for a small, true piece of art history.

## Run it

```bash
npm install
npm run dev       # http://localhost:5174
npm run build     # production build → dist/
npm run preview   # serve the build
```

Add `?enter` to a dev URL to skip the "Enter the gallery" button, or `?debug` for a frame-rate/GPU readout.

## Edit the content

Everything visitors read is in [`src/content.js`](src/content.js): gallery details (name, address, hours, email, socials), the exhibition and its works, the paintings, the Learn lessons, events, FAQ and the art facts.

- **Rename the gallery:** change `site.name`, the 3D title lines in `src/world/floors/Lobby.js` and the characters in `scripts/build-font.mjs`, then run `npm run fonts`.
- **Enquiry form:** set `site.formEndpoint` (e.g. Formspree) to receive enquiries directly; otherwise it opens the visitor's email app. "Enquire" buttons on works pre-fill the form.

## Motion & smoothness

- **[Motion](https://motion.dev)** (the framework-free version of Framer Motion) drives every animation: camera dollies, the lift dial and ride, the title intro, staggered label and reader reveals, and count-ups.
- **[Lenis](https://lenis.darkroom.engineering)** gives the 2D site and the long reader panel smooth, momentum scrolling.
- Visitors who prefer reduced motion get quieter transitions automatically.

## Performance & reach

- Only the floor you land on is built before the doors open; the rest are prepared in calm moments or behind the closed lift doors.
- Texture grain runs in a Web Worker; 3D letter files contain only the characters used.
- Quality tiers, a render-pixel budget and dynamic resolution keep it smooth on laptops; browsers without graphics acceleration get a lighter software mode and a notice.
- Every floor, painting and lesson is pre-rendered as crawlable HTML with its own title, description and canonical link, plus `sitemap.xml`, `robots.txt` and `ArtGallery` structured data. The 2D view is a complete, accessible version of the site.
