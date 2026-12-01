import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, profile, experience, skills, wins } from '../data/projects.js';
import { ARROW, ARROW_U, device, img, words, pad2, url } from '../lib/dom.js';

const featured = projects.filter((p) => p.featured);

const marqueeItems = ['UI Design', 'UX Research', 'Design Systems', 'Prototyping', 'Dashboards', 'Mobile Apps', 'Websites'];

export function render() {
  const m = marqueeItems.map((x, i) => `<span>${i % 2 ? `<em>${x}</em>` : x}<i>✺</i></span>`).join('');
  return `
  <section class="hero" id="top">
    <div class="hero__top">
      <div class="avail mono" data-hero-fade><i></i> Available for opportunities</div>
    </div>
    <h1 class="hero__title">
      <span class="line"><span>Interfaces</span></span>
      <span class="line"><span>that <span class="hl">click.</span></span></span>
    </h1>
    <div class="hero__bottom" data-hero-fade>
      <p>UI/UX Designer. I design dashboards, mobile apps and websites for B2B and B2C brands.</p>
      <div class="hero__role mono"><span>1.5+ years in UI/UX design</span><span>Digiconnekt · Nanded, IN</span></div>
      <div class="hero__cta">
        <a href="#/" data-go="work" class="pill pill--ink">See my work ${ARROW}</a>
        <a href="${profile.resume}" target="_blank" rel="noopener" class="pill pill--line">Resume ${ARROW}</a>
      </div>
    </div>
  </section>

  <div class="marquee" aria-hidden="true"><div class="marquee__track"><span>${m}</span><span>${m}</span></div></div>

  <section class="statement" id="intro">
    <p data-words>${words("I'm Syed, a UI/UX designer. I turn messy workflows into *interfaces people trust.*")}</p>
    <div class="statement__meta"><span class="tag">B2B + B2C</span><span class="tag">Dashboards</span><span class="tag">Mobile apps</span><span class="tag">Websites</span><span class="tag">Design systems</span></div>
  </section>

  <section class="work" id="work">
    <div class="work__head">
      <h2 class="sec-title"><span class="line"><span>Selected</span></span><span class="line"><span><em>work</em> (${pad2(projects.length)})</span></span></h2>
      <p>Six deep dives and five more. Click any card for the full case study.</p>
    </div>
    <div class="stack">
      ${featured
        .map(
          (p, i) => `
        <a class="pcard" href="#/work/${p.slug}" data-cursor="View" style="--c:${p.color};--ci:${p.ink};--ca:${p.accent}">
          <span class="pcard__num" aria-hidden="true">${pad2(i + 1)}</span>
          <div class="pcard__info">
            <div>
              <div class="pcard__tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
              <span class="mono">${p.industry}</span>
              <h3>${p.short}</h3>
              <p>${p.tagline}</p>
            </div>
            <span class="pcard__go">View case study ${ARROW}</span>
          </div>
          <div class="pcard__vis">${p.thumbs.map((t) => device(t)).join('')}</div>
        </a>`,
        )
        .join('')}
    </div>
  </section>

  <section class="plist" id="all-work">
    <div class="plist__head"><h3 class="mono">Index · all projects</h3><span class="mono">${pad2(projects.length)} case studies</span></div>
    ${projects
      .map(
        (p, i) => `
      <a class="plist__row" href="#/work/${p.slug}" data-preview="${url(p.cover.folder, p.cover.file)}" data-cursor="Open">
        <span class="mono">${pad2(i + 1)}</span>
        <h4>${p.title}</h4>
        <div class="tags">${p.tags.slice(0, 2).map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        ${ARROW}
      </a>`,
      )
      .join('')}
  </section>
  <div class="preview" id="preview"><img alt="" /></div>

  <section class="stats" id="numbers">
    <div class="stat"><b data-count="1.5" data-suffix="+">0</b><p>Years designing and building interfaces</p></div>
    <div class="stat"><b data-count="12" data-suffix="+">0</b><p>Website and dashboard designs shipped</p></div>
    <div class="stat"><b data-count="56" data-suffix="%">0</b><p>Fewer design revisions after prototype testing</p></div>
    <div class="stat"><b data-count="200" data-suffix="%">0</b><p>Social engagement growth across brands</p></div>
  </section>

  <section class="process" id="process">
    <h2 class="sec-title"><span class="line"><span>How I take an idea</span></span><span class="line"><span>from <em>messy</em> to shipped</span></span></h2>
    <div class="steps">
      <div class="step"><small>01</small><div><h4>Listen & research</h4><p>User interviews, UX research and a close read of how people really work today.</p></div></div>
      <div class="step"><small>02</small><div><h4>Structure the flow</h4><p>Navigation, journeys and information architecture that make the next step obvious.</p></div></div>
      <div class="step"><small>03</small><div><h4>Design the system</h4><p>Reusable Figma components, tokens and interactive prototypes, validated before handoff.</p></div></div>
      <div class="step"><small>04</small><div><h4>Hand off & review</h4><p>Specs and assets for developers, then a review of built screens for spacing, type and responsiveness.</p></div></div>
    </div>
  </section>

  <section class="about" id="about">
    <div class="about__left">
      <span class="mono eyebrow">About</span>
      <h2 class="sec-title" style="margin-top:20px"><span class="line"><span>Designer</span></span><span class="line"><span>who <em>cares</em></span></span></h2>
      <div class="about__photo">
        <img src="/syed.webp" alt="Portrait of Syed Abdullah Owaisi" loading="lazy" />
        <svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="circ" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/></defs><text><textPath href="#circ">Syed Abdullah Owaisi · UI/UX · Front-end · Nanded ·</textPath></text></svg>
      </div>
    </div>
    <div class="about__right">
      <p class="about__lead" data-words>${words("I design products people find *easy to use.* Clear structure, thoughtful detail and clean handoffs to developers.")}</p>
      <div class="about__cols">
        <div>
          <h5>Skills</h5>
          ${Object.entries(skills).map(([k, v]) => `<div class="chips" aria-label="${k}">${v.map((s) => `<span class="chip">${s}</span>`).join('')}</div>`).join('')}
        </div>
        <div>
          <h5>Education</h5>
          <ul>
            <li>B.Tech, Computer Engineering<small>Gramin Technical and Management Campus, Nanded · 2020 to 2024</small></li>
            <li>HSC<small>Al-Rizwan Jr College and Group of Schools, Nanded · 2018 to 2020</small></li>
          </ul>
          <h5 style="margin-top:34px">Recognition</h5>
          <ul>${wins.map((w) => `<li>${w}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </section>

  <section class="exp" id="experience">
    <h2 class="sec-title" style="margin-bottom:7vh"><span class="line"><span>Where I've</span></span><span class="line"><span>been <em>working</em></span></span></h2>
    ${experience
      .map(
        (e) => `
      <article class="exp__row">
        <div><h4>${e.org}</h4><span class="mono">${e.when}</span><p style="margin-top:10px;font-weight:600">${e.role}</p></div>
        <ul>${e.points.map((p) => `<li>${p}</li>`).join('')}</ul>
      </article>`,
      )
      .join('')}
  </section>

  <section class="contact" id="contact">
    <button class="totop" id="toTop" aria-label="Back to top" data-cursor="Top">${ARROW_U}</button>
    <span class="mono eyebrow">Contact</span>
    <h2 class="sec-title" style="margin-top:3vh"><span class="line"><span>Let's make</span></span><span class="line"><span>something <em>good.</em></span></span></h2>
    <a class="contact__mail" href="mailto:${profile.email}" data-cursor="Mail">${profile.email}</a>
    <div class="contact__grid">
      <div><small>Phone</small><a href="tel:${profile.phone.replace(/\s/g, '')}">${profile.phone}</a></div>
      <div><small>Based in</small><p>${profile.location}</p></div>
      <div><small>Resume</small><a href="${profile.resume}" target="_blank" rel="noopener">Download PDF ↗</a></div>
      ${Object.entries(profile.links).filter(([, v]) => v).map(([k, v]) => `<div><small>${k}</small><a href="${v}" target="_blank" rel="noopener">Open ↗</a></div>`).join('')}
    </div>
    <div class="footer mono"><span>© ${new Date().getFullYear()} ${profile.name}</span><span>Designed & built by me</span></div>
  </section>`;
}

export function init({ lenis, cleanups }) {
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // hero intro (played by main after loader through the returned timeline)
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
  tl.from('.hero__title .line > span', { yPercent: 115, duration: 1.3, stagger: 0.12 })
    .from('.hero__title .hl', { scale: 0.4, rotate: -20, opacity: 0, duration: 1, ease: 'back.out(2)' }, '-=0.7')
    .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.5);


  // marquee
  const track = q('.marquee__track');
  const mq = gsap.to(track, { xPercent: -50, ease: 'none', duration: 28, repeat: -1 });
  ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onUpdate: (s) => gsap.to(mq, { timeScale: 1 + Math.abs(s.getVelocity() / 400) * (s.direction), duration: 0.4, overwrite: true }) });

  // word fill
  qa('[data-words]').forEach((p) => {
    gsap.to(qa('.w', p), { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 } });
  });

  // section titles
  qa('.sec-title').forEach((t) => {
    gsap.from(qa('.line > span', t), { yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: t, start: 'top 88%' } });
  });

  // stacking cards
  const cards = qa('.pcard');
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (next) {
      gsap.to(card, { scale: 0.93, ease: 'none', scrollTrigger: { trigger: next, start: 'top 95%', end: 'top 12%', scrub: true } });
    }
    qa('.dev', card).forEach((dev, j) => {
      gsap.fromTo(dev, { y: 60 + j * 30 }, { y: -50 - j * 25, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    gsap.from(card.querySelector('.pcard__info h3'), { yPercent: 40, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: card, start: 'top 80%' } });
  });

  // list preview
  const prev = q('#preview'), pimg = q('img', prev);
  const px = gsap.quickTo(prev, 'x', { duration: 0.5, ease: 'power3' }), py = gsap.quickTo(prev, 'y', { duration: 0.5, ease: 'power3' });
  const mv = (e) => { px(e.clientX + 30); py(e.clientY - 90); };
  window.addEventListener('mousemove', mv);
  cleanups.push(() => window.removeEventListener('mousemove', mv));
  qa('.plist__row').forEach((row) => {
    row.addEventListener('mouseenter', () => { pimg.src = row.dataset.preview; gsap.to(prev, { opacity: 1, scale: 1, rotate: gsap.utils.random(-5, 5), duration: 0.5, ease: 'power3.out' }); });
    row.addEventListener('mouseleave', () => gsap.to(prev, { opacity: 0, scale: 0.7, duration: 0.4 }));
  });
  gsap.from(qa('.plist__row'), { opacity: 0, y: 40, stagger: 0.06, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.plist', start: 'top 75%' } });

  // counters
  qa('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', dec = String(end).includes('.') ? 1 : 0;
    const o = { v: 0 };
    el.innerHTML = '0' + (suf ? `<sup>${suf}</sup>` : '');
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onUpdate: () => (el.innerHTML = o.v.toFixed(dec) + (suf ? `<sup>${suf}</sup>` : '')) });
  });
  gsap.from(qa('.stat'), { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 80%' } });

  // process + about + exp
  gsap.from(qa('.step'), { y: 90, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 82%' } });
  gsap.from(qa('.chip'), { y: 20, opacity: 0, stagger: 0.025, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.about__cols', start: 'top 80%' } });
  gsap.from(q('.about__photo'), { scale: 0.7, opacity: 0, rotate: -12, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.about__photo', start: 'top 88%' } });
  qa('.exp__row').forEach((r) => gsap.from(r, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: r, start: 'top 85%' } }));
  gsap.from(q('.contact__mail'), { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.contact__mail', start: 'top 92%' } });

  q('#toTop').addEventListener('click', (e) => { e.preventDefault(); lenis.scrollTo(0, { duration: 1.6 }); });

  return tl;
}
