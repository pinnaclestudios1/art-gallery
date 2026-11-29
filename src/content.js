/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  GALERIE SOLENNE — SITE CONTENT
 *  Every word on the website lives in this file. Edit freely.
 *
 *  "Galerie Solenne" is a PLACEHOLDER name. To rename the gallery, change
 *  `site.name` / `site.shortName` here, the 3D title in
 *  src/world/floors/Lobby.js, then run `npm run fonts`.
 *
 *  ⚠ Items marked SAMPLE (artists, artworks, events, quotes, numbers) are
 *    placeholder content. The Learn section (art history & theory) is
 *    factual and can stay.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Galerie Solenne',
  shortName: 'Solenne',
  url: 'https://art-gallery-omega-indol.vercel.app', // TODO: swap for the gallery's own domain
  email: 'hello@example.com', // TODO
  phone: '+00 000 000 0000', // TODO
  address: '12 Rue des Arts, Old Town', // TODO
  hours: [
    { days: 'Tuesday – Saturday', time: '10:00 – 18:00' },
    { days: 'Thursday late', time: 'until 21:00' },
    { days: 'Sunday', time: '12:00 – 17:00' },
    { days: 'Monday', time: 'Closed' },
  ],
  admission: 'Free entry. Guided tours on request.',
  tagline: 'Contemporary art, light & form.',
  description:
    'Galerie Solenne is a contemporary art gallery presenting sculpture, painting and light. Visit the current exhibition, explore the collection and learn the ideas behind the art.',
  founded: '2014', // SAMPLE
  socials: [
    // TODO: add the gallery's real profiles
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],
  // Optional: a form endpoint (Formspree, Getform, your own API…). If empty, the
  // enquiry form opens the visitor's email app instead.
  formEndpoint: '',
};

/** The building: one floor = one page. */
export const floors = [
  {
    id: 'lobby',
    path: '/',
    level: 'G',
    name: 'The Foyer',
    nav: 'Foyer',
    title: 'Galerie Solenne — Contemporary Art Gallery',
    description: site.description,
    docent: 'Welcome. Scroll, swipe or use the arrow keys to walk.',
  },
  {
    id: 'exhibition',
    path: '/exhibition',
    level: '1',
    name: 'Current Exhibition',
    nav: 'Exhibition',
    title: 'Form & Light — Current Exhibition | Galerie Solenne',
    description: 'Form & Light: seven sculptural works on structure, rhythm and illumination. Now on view at Galerie Solenne.',
    docent: 'Sculpture is the one art you can walk around. Take your time.',
  },
  {
    id: 'collection',
    path: '/collection',
    level: '2',
    name: 'The Painting Hall',
    nav: 'Collection',
    title: 'The Collection — Paintings | Galerie Solenne',
    description: 'Paintings from the Galerie Solenne collection, with notes on each artist, technique and idea.',
    docent: 'Select any painting to read its story.',
  },
  {
    id: 'learn',
    path: '/learn',
    level: '3',
    name: 'The Learning Rotunda',
    nav: 'Learn',
    title: 'Learn — Art History, Colour & Theory | Galerie Solenne',
    description: 'A short, clear guide to looking at art: the elements and principles of design, colour theory, the great movements and the big theories of what art is.',
    docent: 'Six short lessons. You will never look at a painting the same way.',
  },
  {
    id: 'visit',
    path: '/visit',
    level: 'R',
    name: 'The Roof Terrace',
    nav: 'Visit',
    title: 'Visit — Hours, Events & Enquiries | Galerie Solenne',
    description: 'Opening hours, upcoming talks and openings, private viewings and artwork enquiries at Galerie Solenne.',
    docent: 'Our door is open. We would love to see you.',
  },
];

export const hero = {
  kicker: 'Contemporary art gallery',
  headline: 'Where light becomes form.',
  sub: 'Sculpture, painting and ideas, across five floors. Step inside and take your time.',
  primary: { label: 'Begin the visit', action: 'next' },
  secondary: { label: 'Plan your visit', href: '/visit' },
};

export const manifesto = {
  kicker: 'About the gallery',
  title: 'A slower way of seeing.',
  body:
    'Galerie Solenne shows living artists whose work rewards a second look. We believe art is not decoration but a way of thinking with the eyes, so every exhibition comes with the context to help you look closer.',
  // SAMPLE figures
  stats: [
    { value: '2014', label: 'Founded' },
    { value: '38', label: 'Artists represented' },
    { value: '6', label: 'Exhibitions a year' },
    { value: '40k', label: 'Visitors last year' },
  ],
};

/** Floor 1 — current exhibition. SAMPLE artists and works. `art` picks the 3D sculpture. */
export const exhibition = {
  title: 'Form & Light',
  subtitle: 'Seven sculptural studies',
  dates: '14 Nov 2026 – 22 Feb 2027', // SAMPLE
  curator: 'Curated by Inès Marchetti', // SAMPLE
  intro:
    'Seven artists, seven answers to one question: what happens when light meets structure? The works move from strict geometry to living rhythm. Walk slowly; most of them change as you move.',
  works: [
    {
      id: 'lattice',
      no: '01',
      artist: 'Mara Kovač',
      title: 'Lattice No. 7',
      year: '2025',
      art: 'lattice',
      medium: 'Lacquered aluminium, motor',
      size: '120 × 120 × 120 cm',
      note: 'A cube that keeps rearranging itself. Kovač borrows the logic of a puzzle to ask how much a form can change before it stops being itself.',
      look: ['Watch one layer turn, then the next', 'Notice the single warm cubes', 'Does it ever return to the start?'],
      status: 'Available',
    },
    {
      id: 'triptych',
      no: '02',
      artist: 'Jonah Weiss',
      title: 'Screens (Triptych)',
      year: '2026',
      art: 'triptych',
      medium: 'Printed glass, steel cable',
      size: 'Three panels, 150 × 100 cm each',
      note: 'Three floating panels, like windows left open on a desktop. A triptych is one of the oldest formats in Western art, here used for the images we scroll past every day.',
      look: ['Stand to the side: the panels separate in depth', 'Compare the three palettes'],
      status: 'Available',
    },
    {
      id: 'knot',
      no: '03',
      artist: 'Aiko Tanabe',
      title: 'Endless Line',
      year: '2024',
      art: 'knot',
      medium: 'Iridescent resin, brass wire',
      size: '90 × 90 × 70 cm',
      note: 'A single closed line that never ends. Its iridescent surface shifts colour with your position, so no two visitors see quite the same work. The brass spiral follows the golden ratio.',
      look: ['Move left and right: watch the colour slide', 'Follow the line with your eyes from any point'],
      status: 'Private collection',
    },
    {
      id: 'seal',
      no: '04',
      artist: 'Samuel Okafor',
      title: 'Coin for an Unknown City',
      year: '2025',
      art: 'seal',
      medium: 'Cast bronze, gold leaf',
      size: 'Ø 170 cm',
      note: 'A monumental coin for a place that does not exist. Okafor asks what we choose to stamp on our money, and what that says about what a society values.',
      look: ['Read the text around the rim', 'The red dot marks the highest point'],
      status: 'Available',
    },
    {
      id: 'wave',
      no: '05',
      artist: 'Lena Moreau',
      title: 'Field (Breathing)',
      year: '2026',
      art: 'wave',
      medium: '144 coloured blocks, kinetic base',
      size: '160 × 160 cm',
      note: 'A field of blocks rising and falling like a slow breath. Kinetic art, art that moves, has a long history, from Alexander Calder’s mobiles to today’s digital works.',
      look: ['Find the centre of the ripple', 'Notice the gradient from warm to cool'],
      status: 'Available',
    },
    {
      id: 'gears',
      no: '06',
      artist: 'Tomás Rivera',
      title: 'Perpetual',
      year: '2023',
      art: 'gears',
      medium: 'Brass, steel, painted steel',
      size: '140 × 110 × 30 cm',
      note: 'Three gears turning forever and going nowhere. Rivera’s work is a gentle joke about productivity, and a beautiful machine in its own right.',
      look: ['Count the teeth: why do they turn at different speeds?'],
      status: 'Available',
    },
    {
      id: 'ascent',
      no: '07',
      artist: 'Priya Raman',
      title: 'Ascent',
      year: '2026',
      art: 'ascent',
      medium: 'Painted wood, glass, LED',
      size: '180 × 90 × 60 cm',
      note: 'Five columns climb towards a small glowing peak, watched by a circling lens. Raman makes visible the human urge to measure and to climb.',
      look: ['Watch the columns grow and settle', 'Where does the lens stop?'],
      status: 'Available',
    },
  ],
};

/**
 * Floor 2 — paintings. SAMPLE artists and works.
 * `palette` + `style` drive the painting generated on each canvas:
 * orbits | grid | waves | blocks | bars | rings
 */
export const paintings = [
  {
    slug: 'orbit-of-small-suns',
    artist: 'Céleste Arnaud',
    title: 'Orbit of Small Suns',
    year: '2024',
    medium: 'Oil on linen',
    size: '140 × 100 cm',
    movement: 'Lyrical abstraction',
    summary: 'Concentric paths and drifting lights: a quiet painting about distance and gravity.',
    about:
      'Arnaud paints in thin, translucent layers, building up to forty glazes so that the colour seems lit from within. The central orange disc anchors the composition while smaller bodies drift along elliptical paths.',
    technique:
      'Glazing: thin transparent layers of oil paint over a dry underlayer. Light passes through each layer and reflects back, giving a depth that a single opaque coat cannot.',
    look: 'Stand close, then step back. Up close you will see the separate glazes; from a distance they fuse into one glowing field.',
    quote: { text: 'I paint the space between things.', by: 'Céleste Arnaud' },
    palette: ['#0f3d3a', '#1f7a6d', '#f2e6c9', '#ff8a5b'],
    style: 'orbits',
    status: 'Available — price on request',
  },
  {
    slug: 'garden-in-grid',
    artist: 'Hugo Lindqvist',
    title: 'Garden in Grid',
    year: '2025',
    medium: 'Acrylic on canvas',
    size: '120 × 120 cm',
    movement: 'Geometric abstraction',
    summary: 'A garden reduced to squares: order, repetition and a few bright surprises.',
    about:
      'Lindqvist starts from photographs of his allotment and translates each plant into a single square of colour. The rigid grid recalls Agnes Martin and the Bauhaus, but the irregular yellows keep it alive.',
    technique:
      'Masking: each square is taped off and painted in flat acrylic. The tiny ridges left at the edges are deliberate, a trace of the hand inside a machine-like system.',
    look: 'Try to find a pattern in where the yellow squares fall. There isn’t one: it’s the garden, not a formula.',
    quote: { text: 'A grid is a fence that lets the light in.', by: 'Hugo Lindqvist' },
    palette: ['#203a1c', '#6aa84f', '#f6f0dc', '#e8c547'],
    style: 'grid',
    status: 'Available — price on request',
  },
  {
    slug: 'night-current',
    artist: 'Ama Boateng',
    title: 'Night Current',
    year: '2025',
    medium: 'Oil and graphite on canvas',
    size: '180 × 130 cm',
    movement: 'Contemporary abstraction',
    summary: 'Dozens of drawn lines rise and fall like water at night, cut by one golden thread.',
    about:
      'Boateng draws each line in graphite before painting the ground around it, so the lines are left as the bare canvas rather than added on top. The single gold line marks the moment a river turns at dawn.',
    technique:
      'Reserve painting: instead of painting a line, the artist paints everything around it, leaving the line “reserved” as untouched canvas. Watercolourists have used this for centuries.',
    look: 'Follow the gold line from left to right. Then notice how every other line bends to make room for it.',
    quote: { text: 'Rivers taught me patience.', by: 'Ama Boateng' },
    palette: ['#14213d', '#3a5a9b', '#e5e5e5', '#fca311'],
    style: 'waves',
    status: 'Reserved',
  },
  {
    slug: 'five-chords',
    artist: 'Rafael Ortiz',
    title: 'Five Chords',
    year: '2023',
    medium: 'Oil on canvas',
    size: '150 × 150 cm',
    movement: 'Colour field',
    summary: 'Overlapping rings of colour that behave like musical chords.',
    about:
      'Ortiz is also a jazz guitarist. He thinks of each ring as a note and the overlaps as harmonies: where two colours cross, a third appears. Wassily Kandinsky made the same connection between colour and music a century ago.',
    technique:
      'Optical mixing: where translucent colours overlap, the eye reads a new colour that was never mixed on the palette.',
    look: 'Find the places where the rings overlap. Which colours appear there that you cannot see anywhere else?',
    quote: { text: 'Every colour has a pitch.', by: 'Rafael Ortiz' },
    palette: ['#2b1a3d', '#7b4bb7', '#fff4e0', '#ffcf5c'],
    style: 'rings',
    status: 'Available — price on request',
  },
  {
    slug: 'record-of-a-summer',
    artist: 'Noor Haddad',
    title: 'Record of a Summer',
    year: '2026',
    medium: 'Acrylic and gouache on panel',
    size: '100 × 160 cm',
    movement: 'Contemporary',
    summary: 'A summer’s worth of sounds painted as a waveform, bar by bar.',
    about:
      'Haddad recorded one hour of sound every day for a summer and painted each recording as a single vertical bar. The painting is a diary you can read from left to right, loud days and quiet ones.',
    technique:
      'Gouache: an opaque watercolour that dries matt and flat. Set against glossy acrylic, it makes some bars seem to sit forward and others to sink back.',
    look: 'Find the tallest bar, the loudest day. Then find the quietest.',
    quote: { text: 'Silence has a shape too.', by: 'Noor Haddad' },
    palette: ['#1b1b2f', '#e43f5a', '#f6e9e9', '#3fc1c9'],
    style: 'bars',
    status: 'Available — price on request',
  },
  {
    slug: 'city-in-blocks',
    artist: 'Wen Li',
    title: 'City in Blocks',
    year: '2024',
    medium: 'Oil on canvas',
    size: '130 × 110 cm',
    movement: 'Neo-plasticism (homage)',
    summary: 'An affectionate answer to Piet Mondrian: a city map rebuilt in colour blocks.',
    about:
      'Wen Li walked every street of her neighbourhood and recorded it as rectangles: parks green, markets orange, homes cream. The result nods to Mondrian’s “Broadway Boogie Woogie” (1942–43), his painting of New York’s grid.',
    technique:
      'Hard-edge painting: crisp boundaries between flat areas of colour, with no blending, so each block reads as a single clear decision.',
    look: 'Look for the one block that breaks the grid. Every map has a place that doesn’t fit.',
    quote: { text: 'My street is a painting I walk through.', by: 'Wen Li' },
    palette: ['#10243e', '#2a9d8f', '#f1faee', '#f4a261'],
    style: 'blocks',
    status: 'Available — price on request',
  },
];

/**
 * Floor 3 — Learn. Factual, written for curious non-specialists.
 * Each topic has a short placard text and a longer note (opened with "Read the note").
 */
export const learn = {
  intro:
    'You don’t need a degree to enjoy art, but a few ideas make every visit richer. These six short lessons cover what art is made of, how it is organised, how colour works, where today’s art comes from, and how to look.',
  topics: [
    {
      id: 'elements',
      kicker: 'Lesson 1',
      title: 'The elements of art',
      short:
        'Every artwork is built from the same seven ingredients: line, shape, form, space, colour, value and texture.',
      list: [
        ['Line', 'A mark with length and direction. It can lead the eye, outline or express energy.'],
        ['Shape', 'A flat, enclosed area: geometric (circles, squares) or organic (free and irregular).'],
        ['Form', 'A shape with three dimensions, real in sculpture or suggested in painting.'],
        ['Space', 'The area around and between things: positive (the subject) and negative (the gaps).'],
        ['Colour', 'Light reflected off a surface, described by hue, saturation and value.'],
        ['Value', 'How light or dark something is. Strong value contrast creates drama.'],
        ['Texture', 'How a surface feels, or looks like it would feel.'],
      ],
      long: [
        'Artists and teachers often describe art as a language. If so, the elements are its alphabet. Whether you are looking at a cave painting or a digital installation, you will find the same building blocks.',
        'Try naming them in front of any work. Where is the strongest line? Which shapes repeat? Is the space deep or flat? Is the colour warm or cool, bright or muted? Simply naming what you see slows you down, and slowing down is where looking begins.',
        'The cairn in this room, a stack of balanced stones, shows several elements at once: real three-dimensional form, the texture of stone, the negative space around it, and the single warm stone at the top, a lesson in how colour creates emphasis.',
      ],
    },
    {
      id: 'history',
      kicker: 'Lesson 2',
      title: 'A short history of Western art',
      short: 'Six centuries in four steps: from the Renaissance’s perfect perspective to today’s anything-goes contemporary art.',
      timeline: [
        ['Renaissance', 'c. 1400–1600', 'A rebirth of classical ideas. Linear perspective, anatomy and balance. Leonardo da Vinci, Michelangelo, Raphael.'],
        ['Impressionism', '1860s–1880s', 'Painting outdoors to catch fleeting light, with quick visible brushstrokes. Claude Monet, Berthe Morisot, Edgar Degas.'],
        ['Modernism', 'c. 1900–1960s', 'Breaking the rules of representation: Cubism, Surrealism, abstraction. Pablo Picasso, Hilma af Klint, Mark Rothko.'],
        ['Contemporary', '1970s–today', 'Ideas, materials and media of every kind: installation, video, performance, digital. Art about the world we live in now.'],
      ],
      long: [
        'Art history is not a straight line of progress, but a long conversation in which each generation answers the last.',
        'The Renaissance (c. 1400–1600) revived ideas from ancient Greece and Rome. Artists such as Filippo Brunelleschi developed linear perspective, a mathematical way to make a flat surface look deep. Leonardo, Michelangelo and Raphael set ideals of harmony that lasted for centuries.',
        'Baroque art (c. 1600–1750) added drama and movement: Caravaggio’s spotlit darkness, Rembrandt’s psychology. Academies later fixed strict rules for “correct” painting.',
        'In the 1860s–1880s the Impressionists broke those rules. Painting outdoors, Monet, Morisot, Renoir and others caught changing light with quick, visible brushstrokes. Critics mocked them; the name itself comes from a sneering review of Monet’s “Impression, Sunrise” (1872).',
        'Modernism (roughly 1900–1960s) went further. Picasso and Braque’s Cubism showed several viewpoints at once. Surrealists such as Salvador Dalí and René Magritte painted dreams. Abstraction, pioneered by Hilma af Klint, Wassily Kandinsky and Piet Mondrian, gave up depicting things altogether. After 1945, Abstract Expressionists such as Jackson Pollock and Mark Rothko made huge, emotional canvases, followed by Pop Art (Andy Warhol) and Minimalism (Donald Judd, Agnes Martin).',
        'Contemporary art (from about the 1970s) uses any medium: installation, video, performance, the internet. It is often less about how something looks than about the ideas and experiences it opens up.',
      ],
    },
    {
      id: 'movements',
      kicker: 'Lesson 3',
      title: 'Six movements to recognise',
      short: 'A field guide: the visual clues that help you name what you are looking at.',
      list: [
        ['Impressionism', 'Visible dabs of colour, outdoor light, everyday scenes.'],
        ['Post-Impressionism', 'Bolder colour and structure. Think Van Gogh’s swirls or Cézanne’s blocks.'],
        ['Cubism', 'Objects broken into facets and seen from several sides at once.'],
        ['Surrealism', 'Dream logic: realistic painting of impossible things.'],
        ['Abstract Expressionism', 'Big gestures or vast fields of colour, emotion over subject.'],
        ['Minimalism', 'Simple geometric forms, industrial materials, nothing extra.'],
      ],
      long: [
        'Movements are labels applied, often afterwards, to artists who shared ideas or methods. They are useful as a starting point, not as boxes.',
        'Impressionism: look for short, separate brushstrokes, pale bright colours and scenes of modern life caught in a passing moment.',
        'Post-Impressionism: Van Gogh, Gauguin, Cézanne and Seurat kept the bright colour but added structure, symbolism or expression. Seurat’s pointillism builds images from tiny dots of pure colour.',
        'Cubism (from 1907): Picasso and Braque flattened space and broke objects into overlapping planes, as if walking around them at once.',
        'Surrealism (from 1924): inspired by Freud’s ideas about the unconscious, artists painted dream images with photographic precision. Magritte’s pipe that is “not a pipe” is a famous example.',
        'Abstract Expressionism (1940s–50s, New York): Pollock’s poured “action paintings” and Rothko’s glowing colour fields, made to be felt as much as seen.',
        'Minimalism (1960s): Donald Judd, Dan Flavin and Agnes Martin stripped art down to essentials, often using factory-made materials, so the viewer notices space, light and their own presence.',
      ],
    },
    {
      id: 'colour',
      kicker: 'Lesson 4',
      title: 'Colour theory',
      short: 'Why some colours sing together: the colour wheel, harmonies and temperature.',
      list: [
        ['Primary', 'Red, yellow and blue in the painter’s traditional wheel, the colours you mix the others from.'],
        ['Secondary', 'Orange, green and violet: each mixed from two primaries.'],
        ['Complementary', 'Opposites on the wheel (blue/orange). Side by side they make each other look brighter.'],
        ['Analogous', 'Neighbours on the wheel (blue, teal, green): calm and harmonious.'],
        ['Temperature', 'Warm colours seem to advance; cool colours seem to recede.'],
        ['Value & saturation', 'How light or dark, and how intense or greyed, a colour is.'],
      ],
      long: [
        'From 1666 Isaac Newton split white light into a spectrum with a prism, and in “Opticks” (1704) he arranged the colours in a circle: the first colour wheel. Painters later adopted a wheel based on red, yellow and blue as primaries.',
        'Screens work differently. They mix light, not pigment, using red, green and blue (additive colour). Printers use cyan, magenta and yellow (subtractive colour). The painter’s red-yellow-blue wheel remains a useful guide for harmony.',
        'Complementary colours sit opposite each other. Placed side by side, each makes the other look more intense, a fact the chemist Michel Eugène Chevreul described in 1839 and which inspired the Impressionists. Van Gogh loved blue against orange.',
        'Analogous colours sit next to each other and feel calm. Temperature matters too: warm reds and oranges seem to come forward, cool blues and greens to fall back, which painters use to create depth.',
        'Colour is also relative. Josef Albers, in “Interaction of Color” (1963), showed that the same grey can look completely different depending on what surrounds it. The swatch wall in this room is arranged as a colour wheel: find the complementary pairs opposite each other.',
      ],
    },
    {
      id: 'looking',
      kicker: 'Lesson 5',
      title: 'How to look at art',
      short: 'A four-step method used by museum educators: describe, analyse, interpret, judge.',
      list: [
        ['1 · Describe', 'What do you see? List it plainly, without opinions: colours, shapes, subjects, size.'],
        ['2 · Analyse', 'How is it organised? Where does your eye go first, and why?'],
        ['3 · Interpret', 'What might it mean? Use the title, the date and your own associations.'],
        ['4 · Judge', 'Does it work for you, and why? Now your opinion counts.'],
      ],
      long: [
        'This method was set out by the art educator Edmund Burke Feldman in the 1960s and 70s, and is still used in classrooms and galleries. Its power is in the order: we usually jump straight to “I like it” or “I don’t”, and stop looking.',
        'Describe: name only what is there. “A red circle on a dark ground, about the size of a door.” This alone makes you notice details you would miss.',
        'Analyse: think about relationships. What is repeated? What contrasts? Where is the focal point? How do the elements and principles from the other lessons work here?',
        'Interpret: ask what the work might be about. The title, the date, the materials and the artist’s other work are clues, but your own response is valid evidence too.',
        'Judge: finally, decide. Is it successful at what it seems to attempt? Does it move you? You may find that, after the first three steps, your judgement has changed.',
        'One more tip: slow down. Studies of museum visitors have found that people often spend well under half a minute in front of a work. Try spending three full minutes with just one piece today.',
      ],
    },
    {
      id: 'theories',
      kicker: 'Lesson 6',
      title: 'What is art? Four big theories',
      short: 'Philosophers have argued for 2,500 years. Four answers you will hear in every gallery.',
      list: [
        ['Mimesis (imitation)', 'Art copies reality. Plato and Aristotle, ancient Greece.'],
        ['Expression', 'Art communicates feeling from artist to viewer. Leo Tolstoy, R. G. Collingwood.'],
        ['Formalism', 'What matters is form itself: line, colour, composition. Clive Bell, Clement Greenberg.'],
        ['Institutional', 'Art is what the art world accepts as art. Arthur Danto, George Dickie.'],
      ],
      long: [
        'Mimesis: for Plato and Aristotle, art was imitation (mimesis) of the world. Plato distrusted it as a copy of a copy; Aristotle saw imitation as natural to humans and a way of learning. For centuries, skill at representing reality was the measure of art.',
        'Expression theory: in “What Is Art?” (1897), Leo Tolstoy argued that art transmits feelings the artist has lived through, so that others are “infected” by them. The philosopher R. G. Collingwood later described art as the expression and clarification of emotion.',
        'Formalism: the critic Clive Bell, in “Art” (1914), claimed that what all art shares is “significant form”: arrangements of lines and colours that stir an aesthetic emotion, whatever the subject. In the mid-20th century Clement Greenberg championed abstract painting in similar terms.',
        'Institutional theory: after Marcel Duchamp exhibited a urinal as “Fountain” (1917), and Andy Warhol showed his “Brillo Boxes” (1964), looks alone could not separate art from everyday objects. Arthur Danto spoke of an “artworld” of theory and history that makes something art; George Dickie argued that art is whatever is presented to an art-world public as a candidate for appreciation.',
        'None of these answers covers everything, and that is the point. Next time someone says “my child could do that”, you will know it is really a question about which theory they hold.',
      ],
    },
  ],
};

/** Floor 4 / Roof — visit, events, enquiries. SAMPLE events. */
export const visit = {
  kicker: 'Plan your visit',
  title: 'We’d love to see you.',
  body: 'Entry is free. For private viewings, collector enquiries or school visits, send us a note and we will reply within two working days.',
  events: [
    { date: 'Thu 4 Dec', time: '19:00', title: 'Late view: Form & Light by candlelight', type: 'Opening' },
    { date: 'Sat 13 Dec', time: '11:00', title: 'Curator’s tour with Inès Marchetti', type: 'Tour' },
    { date: 'Wed 7 Jan', time: '18:30', title: 'Talk: Why does colour move us?', type: 'Talk' },
    { date: 'Sat 17 Jan', time: '10:00', title: 'Family morning: build a kinetic sculpture', type: 'Workshop' },
  ],
  enquiryTypes: ['Visit / group booking', 'Artwork enquiry', 'Private viewing', 'Press', 'Other'],
};

export const faq = [
  { q: 'Is entry free?', a: 'Yes, the gallery is free to visit. Some evening talks and workshops are ticketed.' },
  { q: 'Can I buy the works on show?', a: 'Many works are for sale. Ask a member of staff or send an artwork enquiry and we will share prices, availability and shipping options.' },
  { q: 'Is the gallery accessible?', a: 'All floors are step-free with a lift. Seating is available on every floor, and large-print guides are at the desk.' },
  { q: 'Can I take photos?', a: 'Personal photography without flash is welcome unless a work is marked otherwise.' },
  { q: 'Do you offer school and group visits?', a: 'Yes. Our education team runs free guided sessions for schools and groups; book at least two weeks ahead.' },
];

/** Shared by the gallery light when a visitor taps it. All well-documented facts. */
export const facts = [
  'The word “museum” comes from the Greek mouseion: a place dedicated to the Muses.',
  'Ultramarine blue was once worth more than gold. It was ground from lapis lazuli mined in Afghanistan.',
  'Michelangelo painted the Sistine Chapel ceiling between 1508 and 1512, mostly standing, not lying down.',
  'Prussian blue, found by accident around 1706, was one of the first modern synthetic pigments.',
  'Monet painted about 25 canvases of the same grainstacks, to catch how light changed with the seasons.',
  'Hilma af Klint was painting abstract works by 1906, before Kandinsky’s first abstractions.',
  'Seurat’s pointillism builds colour from tiny dots that only mix inside your eye.',
  'The Impressionists were named after a mocking review of Monet’s “Impression, Sunrise” (1872).',
  'Paint tubes, invented in 1841, made it practical to paint outdoors, and helped make Impressionism possible.',
];

export const content = { site, floors, hero, manifesto, exhibition, paintings, learn, visit, faq, facts };
export default content;
