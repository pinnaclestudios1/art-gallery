/**
 * Pure HTML-string templates (no DOM access).
 * Used at runtime for the 3D gallery labels AND at build time
 * (vite.config.js) to pre-render the crawlable 2D version of the site.
 */

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const tags = (list, cls = 'tags') => `<ul class="${cls}">${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

const meta = (left, right) => `<header class="placard__meta"><span>${esc(left)}</span><span>${esc(right)}</span></header>`;

const defs = (pairs, cls = 'defs') =>
  `<dl class="${cls}">${pairs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

const enquire = (label, work) => `<button class="btn btn--primary btn--sm" data-enquire="${esc(work)}">${esc(label)}</button>`;

/* ───────────────────────── Foyer ───────────────────────── */

export const tplHero = ({ hero }) => `
  <div class="hero-copy">
    <p class="kicker"><span class="kicker__dot"></span>${esc(hero.kicker)}</p>
    <h1 class="hero-copy__title"><span class="sr-only">Galerie Solenne: </span>${esc(hero.headline)}</h1>
    <p class="hero-copy__sub">${esc(hero.sub)}</p>
    <div class="btn-row">
      <button class="btn btn--primary" data-action="next">${esc(hero.primary.label)} <span aria-hidden="true">↓</span></button>
      <a class="btn btn--ghost" href="${hero.secondary.href}" data-link>${esc(hero.secondary.label)}</a>
    </div>
  </div>`;

export const tplManifesto = ({ manifesto }) => `
  <article class="placard placard--wide">
    ${meta(manifesto.kicker, 'Foyer')}
    <h2 class="placard__title">${esc(manifesto.title)}</h2>
    <p class="placard__body">${esc(manifesto.body)}</p>
    <dl class="stats">
      ${manifesto.stats.map((s) => `<div class="stat"><dt>${esc(s.label)}</dt><dd data-count="${esc(s.value)}">${esc(s.value)}</dd></div>`).join('')}
    </dl>
  </article>`;

export const tplFloorGuide = ({ floors }) => `
  <article class="placard placard--wide">
    ${meta('Floor guide', 'Take the lift')}
    <h2 class="placard__title">Where to next?</h2>
    <ol class="floor-guide">
      ${floors
        .slice(1)
        .map((f) => `<li><a href="${f.path}" data-link><span class="floor-guide__lvl">${esc(f.level)}</span><span class="floor-guide__name">${esc(f.name)}</span><span class="floor-guide__arrow" aria-hidden="true">→</span></a></li>`)
        .join('')}
    </ol>
  </article>`;

/* ───────────────────────── Exhibition (sculpture) ───────────────────────── */

export const tplExhibitionIntro = ({ exhibition: ex }) => `
  <article class="placard placard--wide">
    ${meta('Current exhibition', ex.dates)}
    <h2 class="placard__title">${esc(ex.title)}<span class="placard__sub">${esc(ex.subtitle)}</span></h2>
    <p class="placard__body">${esc(ex.intro)}</p>
    <p class="placard__art">${esc(ex.curator)}</p>
    <ol class="mini-index">${ex.works.map((w) => `<li><button data-goto-stop="${w.id}"><span>${w.no}</span>${esc(w.artist)}</button></li>`).join('')}</ol>
  </article>`;

export const tplWork = (w, ex) => `
  <article class="placard label">
    ${meta(`No. ${w.no}`, ex.title)}
    <p class="label__artist">${esc(w.artist)}</p>
    <h2 class="placard__title label__title"><em>${esc(w.title)}</em>, ${esc(w.year)}</h2>
    <p class="placard__art">${esc(w.medium)}<br/>${esc(w.size)}</p>
    <p class="placard__body">${esc(w.note)}</p>
    <div class="look"><p class="look__head">Look for</p><ul>${w.look.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>
    <div class="btn-row">
      <span class="status ${w.status === 'Available' ? 'is-available' : ''}">${esc(w.status)}</span>
      ${w.status === 'Available' ? enquire('Enquire', `${w.artist}, ${w.title} (${w.year})`) : ''}
    </div>
  </article>`;

export const tplExhibitionEnd = () => `
  <article class="placard">
    ${meta('End of exhibition', 'Floor 1')}
    <h2 class="placard__title">Thank you for walking with us.</h2>
    <p class="placard__body">Upstairs, the Painting Hall holds works from the collection, each with notes on technique and how to look.</p>
    <div class="btn-row"><a class="btn btn--primary" href="/collection" data-link>Up to the paintings ↑</a></div>
  </article>`;

/* ───────────────────────── Collection (paintings) ───────────────────────── */

export const tplCollectionIntro = ({ paintings }) => `
  <article class="placard placard--wide">
    ${meta('Floor 2', 'The Painting Hall')}
    <h2 class="placard__title">From the collection.</h2>
    <p class="placard__body">Six paintings, six ways of making a mark. Select any canvas to read about the artist, the technique and what to look for.</p>
    <ol class="mini-index">${paintings.map((p, i) => `<li><button data-goto-stop="${p.slug}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(p.artist)}</button></li>`).join('')}</ol>
  </article>`;

export const tplPainting = (p, i) => `
  <article class="placard label">
    ${meta(`Painting ${String(i + 1).padStart(2, '0')}`, p.movement)}
    <p class="label__artist">${esc(p.artist)}</p>
    <h2 class="placard__title label__title"><em>${esc(p.title)}</em>, ${esc(p.year)}</h2>
    <p class="placard__art">${esc(p.medium)} · ${esc(p.size)}</p>
    <p class="placard__body">${esc(p.summary)}</p>
    <div class="btn-row"><a class="btn btn--primary btn--sm" href="/collection/${p.slug}" data-link>Read about this painting</a></div>
  </article>`;

export const tplPaintingDetail = (p, { next } = {}) => `
  <article class="case">
    <header class="case__head">
      <p class="kicker">${esc(p.movement)} · ${esc(p.year)}</p>
      <p class="case__artist">${esc(p.artist)}</p>
      <h2 class="case__client"><em>${esc(p.title)}</em></h2>
      ${tags([p.medium, p.size, p.status])}
    </header>
    <div class="case__grid">
      <section><h3>About the work</h3><p>${esc(p.about)}</p></section>
      <section><h3>Technique</h3><p>${esc(p.technique)}</p></section>
      <section class="case__look"><h3>How to look</h3><p>${esc(p.look)}</p></section>
    </div>
    <blockquote class="case__quote"><p>“${esc(p.quote.text)}”</p><cite>${esc(p.quote.by)}</cite></blockquote>
    <footer class="case__foot">
      ${p.status.startsWith('Available') ? enquire('Enquire about this work', `${p.artist}, ${p.title} (${p.year})`) : ''}
      ${next ? `<a class="btn btn--ghost" href="/collection/${next.slug}" data-link>Next: ${esc(next.title)} →</a>` : ''}
    </footer>
  </article>`;

export const tplCollectionEnd = () => `
  <article class="placard">
    ${meta('End of hall', 'Floor 2')}
    <h2 class="placard__title">Want to see more deeply?</h2>
    <p class="placard__body">The Learning Rotunda upstairs has six short lessons on colour, composition, art history and theory.</p>
    <div class="btn-row"><a class="btn btn--primary" href="/learn" data-link>Up to Learn ↑</a><a class="btn btn--ghost" href="/visit" data-link>Plan your visit</a></div>
  </article>`;

/* ───────────────────────── Learn ───────────────────────── */

const lessonBody = (t) =>
  t.timeline
    ? `<ol class="timeline">${t.timeline.map(([name, date, text]) => `<li><span class="timeline__date">${esc(date)}</span><h3>${esc(name)}</h3><p>${esc(text)}</p></li>`).join('')}</ol>`
    : defs(t.list);

export const tplLesson = (t) => `
  <article class="placard placard--wide placard--tall" data-scroll-lock>
    ${meta(t.kicker, 'The Learning Rotunda')}
    <h2 class="placard__title">${esc(t.title)}</h2>
    <p class="placard__body">${esc(t.short)}</p>
    ${lessonBody(t)}
    <div class="btn-row"><a class="btn btn--primary btn--sm" href="/learn/${t.id}" data-link>Read the full note</a></div>
  </article>`;

export const tplLessonDetail = (t, { next } = {}) => `
  <article class="case case--note">
    <header class="case__head">
      <p class="kicker">${esc(t.kicker)} · Learn</p>
      <h2 class="case__client">${esc(t.title)}</h2>
      <p class="case__title">${esc(t.short)}</p>
    </header>
    ${lessonBody(t)}
    <div class="note">${t.long.map((para) => `<p>${esc(para)}</p>`).join('')}</div>
    <footer class="case__foot">
      ${next ? `<a class="btn btn--primary" href="/learn/${next.id}" data-link>Next lesson: ${esc(next.title)} →</a>` : `<a class="btn btn--primary" href="/visit" data-link>Plan your visit</a>`}
    </footer>
  </article>`;

/* ───────────────────────── Visit ───────────────────────── */

export const tplVisit = ({ visit, site }) => `
  <article class="placard placard--panel" data-scroll-lock>
    ${meta(visit.kicker, 'The Roof Terrace')}
    <h2 class="placard__title">${esc(visit.title)}</h2>
    <p class="placard__body">${esc(visit.body)}</p>
    <div class="visit-info">
      <div><h3>Opening hours</h3>${defs(site.hours.map((h) => [h.days, h.time]), 'hours')}</div>
      <div><h3>Find us</h3><p>${esc(site.address)}</p><p>${esc(site.admission)}</p></div>
    </div>
    <form class="form" data-contact-form novalidate>
      <h3 class="form__title">Send an enquiry</h3>
      <div class="form__row">
        <label><span>Name</span><input name="name" autocomplete="name" required /></label>
        <label><span>Email</span><input name="email" type="email" autocomplete="email" required /></label>
      </div>
      <fieldset><legend>About</legend>
        <div class="chips">${visit.enquiryTypes.map((b, i) => `<label class="chip"><input type="radio" name="type" value="${esc(b)}" ${i === 0 ? 'checked' : ''}/><span>${esc(b)}</span></label>`).join('')}</div>
      </fieldset>
      <label><span>Message</span><textarea name="message" rows="3" required></textarea></label>
      <div class="form__foot">
        <button class="btn btn--primary" type="submit">Send enquiry</button>
        <a class="form__mail" href="mailto:${esc(site.email)}">${esc(site.email)}</a>
      </div>
      <p class="form__status" role="status" aria-live="polite"></p>
    </form>
  </article>`;

export const tplEvents = ({ visit, faq }) => `
  <article class="placard placard--panel" data-scroll-lock>
    ${meta('What’s on', 'Talks, tours & openings')}
    <h2 class="placard__title">Coming up.</h2>
    <ol class="events">${visit.events
      .map((e) => `<li><div class="events__date"><strong>${esc(e.date)}</strong><span>${esc(e.time)}</span></div><div><span class="events__type">${esc(e.type)}</span><h3>${esc(e.title)}</h3></div></li>`)
      .join('')}</ol>
    <h3 class="faq__head">Visitor questions</h3>
    <div class="faq">${faq.map((f, i) => `<details ${i === 0 ? 'open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
  </article>`;

export const tplFooter = ({ site, floors }) => `
  <article class="placard placard--wide">
    ${meta('Closing time', `© ${new Date().getFullYear()} ${site.name}`)}
    <h2 class="placard__title">Thank you for visiting.</h2>
    <div class="footer-grid">
      <div><h3>Visit</h3><p>${esc(site.address)}</p><p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p><p>${esc(site.phone)}</p></div>
      <div><h3>Floors</h3><ul>${floors.map((f) => `<li><a href="${f.path}" data-link>${esc(f.level)} · ${esc(f.nav)}</a></li>`).join('')}</ul></div>
      <div><h3>Follow</h3><ul>${site.socials.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`).join('')}</ul></div>
    </div>
    <p class="legal"><a href="#privacy" data-legal="privacy">Privacy</a><a href="#terms" data-legal="terms">Terms</a><span>Free entry · Step-free access</span></p>
  </article>`;

/* ───────────────────────── Classic 2D site (pre-rendered) ───────────────────────── */

export const tplClassic = (c, { logo = '' } = {}) => {
  const { site, floors, hero, manifesto, exhibition: ex, paintings, learn, visit, faq } = c;
  return `
  <header class="classic__header">
    <a class="classic__logo" href="/" data-link>${logo || esc(site.name)}</a>
    <nav aria-label="Main">${floors.map((f) => `<a href="#c-${f.id}">${esc(f.nav)}</a>`).join('')}</nav>
    <button class="btn btn--ghost btn--sm" data-action="toggle-classic">Enter 3D gallery</button>
  </header>
  <main class="classic__main">
    <section id="c-lobby" class="classic__section classic__hero">
      <p class="kicker">${esc(hero.kicker)}</p>
      <h1>${esc(site.name)}</h1>
      <p class="classic__lead">${esc(hero.headline)} ${esc(hero.sub)}</p>
      <p><a class="btn btn--primary" href="#c-visit">${esc(hero.secondary.label)}</a></p>
      <h2>${esc(manifesto.title)}</h2>
      <p>${esc(manifesto.body)}</p>
    </section>
    <section id="c-exhibition" class="classic__section">
      <p class="kicker">Current exhibition · ${esc(ex.dates)}</p>
      <h2>${esc(ex.title)}: ${esc(ex.subtitle)}</h2>
      <p>${esc(ex.intro)}</p>
      <div class="classic__cards">${ex.works
        .map((w) => `<article><span class="classic__no">No. ${w.no}</span><h3>${esc(w.artist)}</h3><p><em>${esc(w.title)}</em>, ${esc(w.year)}<br/>${esc(w.medium)}</p><p>${esc(w.note)}</p></article>`)
        .join('')}</div>
    </section>
    <section id="c-collection" class="classic__section">
      <p class="kicker">The collection</p>
      <h2>Paintings.</h2>
      ${paintings.map((p) => tplPaintingDetail(p)).join('')}
    </section>
    <section id="c-learn" class="classic__section">
      <p class="kicker">Learn</p>
      <h2>Six short lessons in looking.</h2>
      <p>${esc(learn.intro)}</p>
      ${learn.topics.map((t) => tplLessonDetail(t)).join('')}
    </section>
    <section id="c-visit" class="classic__section">
      <p class="kicker">Visit</p>
      ${tplVisit(c)}
      <h2>What’s on</h2>
      <ol class="events">${visit.events.map((e) => `<li><div class="events__date"><strong>${esc(e.date)}</strong><span>${esc(e.time)}</span></div><div><span class="events__type">${esc(e.type)}</span><h3>${esc(e.title)}</h3></div></li>`).join('')}</ol>
      <h2>FAQ</h2>
      <div class="faq">${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
    </section>
  </main>
  <footer class="classic__footer">
    <p>© ${new Date().getFullYear()} ${esc(site.name)} · ${esc(site.address)} · <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>
    <p>${site.socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ')}</p>
  </footer>`;
};

export const jsonLd = ({ site, exhibition, visit }) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ArtGallery',
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.description,
    foundingDate: site.founded,
    address: { '@type': 'PostalAddress', streetAddress: site.address },
    isAccessibleForFree: true,
    sameAs: site.socials.map((s) => s.href),
    event: [
      { '@type': 'ExhibitionEvent', name: `${exhibition.title}: ${exhibition.subtitle}`, description: exhibition.intro },
      ...visit.events.map((e) => ({ '@type': 'Event', name: e.title, description: `${e.type}, ${e.date} ${e.time}` })),
    ],
  });
