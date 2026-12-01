import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { projects, bySlug } from '../data/projects.js';
import { ARROW, ARROW_L, ARROW_U, device, img, words, pad2, dims, url } from '../lib/dom.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

function block(b) {
  if (b.type === 'phones') {
    const tallness = (f) => { const d = dims(b.folder, f); return d.h / d.w > 852 / 393 + 0.12; };
    return `<div class="block"><div class="block__label"><span class="mono">${b.label}</span></div>
      <div class="phones n${b.files.length === 3 ? 3 : 4}">${b.files
        .map((f) => `<div class="pw"><div class="phone ${tallness(f) ? 'is-tall' : ''}" data-ph>${img(b.folder, f)}</div></div>`)
        .join('')}</div></div>`;
  }
  if (b.type === 'kiosk') {
    const names = ['Start', 'Scan passport', 'Scan success', 'Boarding pass', 'View passport', 'Limit exceeded', 'STEB bag', 'STEB bag added'];
    return `<div class="block"><div class="block__label"><span class="mono">${b.label}</span></div>
      <div class="kiosks">${b.files.map((f, i) => `<div class="kw"><div class="kiosk">${img(b.folder, f)}</div><small>${pad2(i + 1)} · ${names[i] || ''}</small></div>`).join('')}</div></div>`;
  }
  if (b.type === 'browser') {
    return `<div class="block"><div class="block__label"><span class="mono">${b.label}</span></div>
      <div class="browser browser--big ${b.still ? 'still' : ''}" data-br><div class="browser__bar"><i></i><i></i><i></i><span>${b.label}</span></div>
      <div class="browser__vp">${img(b.folder, b.file)}</div></div></div>`;
  }
  if (b.type === 'board') {
    return `<div class="block board" data-board><div class="block__label"><span class="mono">${b.label}</span><small>${b.note || ''}</small></div>
      <div class="board__track" data-zoom>${img(b.folder, b.file, { alt: b.label })}</div>
      <div class="board__hint mono">Scroll to pan · click to open full size</div></div>`;
  }
  if (b.type === 'tabs') {
    return `<div class="block" data-tabs><div class="block__label"><span class="mono">${b.label}</span></div>
      <div class="tabs">${b.items.map((it, i) => `<button class="${i ? '' : 'is-on'}" data-file="${it.file}">${it.name}</button>`).join('')}</div>
      <div class="browser browser--big"><div class="browser__bar"><i></i><i></i><i></i><span>${b.items[0].name}</span></div>
      <div class="browser__vp tabs__vp" data-lenis-prevent>${img(b.folder, b.items[0].file)}</div></div></div>`;
  }
  return '';
}

export function render(slug) {
  const p = bySlug[slug];
  const i = projects.indexOf(p);
  const nx = projects[(i + 1) % projects.length];
  const style = `--c:${p.color};--ci:${p.ink};--ca:${p.accent}`;
  const beforeFiles = p.before?.files || [];
  return `
  <article class="case" style="${style}">
    <section class="chero">
      <span class="chero__bg" aria-hidden="true">${pad2(i + 1)}</span>
      <a href="#/" data-go="work" class="chero__back mono">${ARROW_L} All work</a>
      <h1 data-split>${p.title}</h1>
      <p class="chero__tag" data-fade>${p.tagline}</p>
      <div class="chero__meta" data-fade>
        <div><small>Client</small><b>${p.client}</b></div>
        <div><small>My role</small><b>${p.role}</b></div>
        <div><small>Platform</small><b>${p.platform}</b></div>
        <div><small>Tools</small><b>${p.tools}</b></div>
      </div>
      <div class="chero__vis" data-vis>${p.thumbs.map((t) => device(t, { eager: true })).join('')}</div>
    </section>

    <section class="csec">
      <div class="cgrid"><span class="mono">01 · Overview</span>
        <div><p class="big" data-words>${words(p.summary)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:5vh">${p.scope.map((s) => `<span class="chip">${s}</span>`).join('')}</div></div></div>
    </section>

    <section class="csec" style="padding-top:2vh">
      <div class="cgrid"><span class="mono">02 · The problem</span>
        <div><p class="big" data-words>${words(p.problem)}</p>
          <ul class="pts">${p.problemPoints.map((x, k) => `<li><small>${pad2(k + 1)}</small><span>${x}</span></li>`).join('')}</ul></div></div>
    </section>

    <section class="csec" style="padding-top:2vh">
      <div class="cgrid"><span class="mono">03 · Approach</span>
        <div><p class="big" data-words>${words('How I got from the problem to the *solution.*')}</p></div></div>
      <div class="csteps">${p.process.map((s, k) => `<div class="cstep"><small>0${k + 1}</small><div><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join('')}</div>
      ${beforeFiles.length ? `<div class="beforeafter"><h4 class="mono">Before · the original UI</h4><div class="ba">${beforeFiles.map((f) => `<div class="phone">${img(p.before.folder, f)}</div>`).join('')}</div></div>` : ''}
    </section>

    <section class="blocks">
      <div class="blocks__title"><h2 class="sec-title"><span class="line"><span>The <em>work</em></span></span></h2><span class="mono">${p.platform}</span></div>
      ${p.blocks.map(block).join('')}
    </section>

    <section class="csec">
      <div class="cgrid"><span class="mono">04 · Key decisions</span>
        <div><p class="big" data-words>${words('What I designed, and *why it works.*')}</p></div></div>
      <div class="solutions">${p.solution.map((s, k) => `<div class="sol"><small>${pad2(k + 1)}</small><h4>${s.t}</h4><p>${s.d}</p></div>`).join('')}</div>
    </section>

    <section class="impact">
      <span class="mono eyebrow">05 · Outcome</span>
      <div class="impact__grid">${p.impact.map((m) => `<div class="imp"><b ${/^\d+(\.\d+)?(%|\+)?$/.test(m.n) ? `data-n="${m.n}"` : ''}>${m.n}</b><p>${m.l}</p></div>`).join('')}</div>
      ${p.footnote ? `<small class="fn mono">${p.footnote}</small>` : ''}
    </section>

    <a class="next" href="#/work/${nx.slug}" data-cursor="Next" style="--n:${nx.color};--ni:${nx.ink}">
      <span class="mono">Next project · ${pad2(projects.indexOf(nx) + 1)}</span>
      <h2>${nx.short}</h2>
      <div class="next__row"><span style="max-width:34ch;opacity:.8">${nx.tagline}</span><span class="next__arrow">${ARROW}</span></div>
    </a>
  </article>`;
}

export function init({ lenis, cleanups }) {
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => [...r.querySelectorAll(s)];
  const mobile = matchMedia('(max-width: 800px)').matches;

  // hero
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
  const h1 = q('.chero h1');
  const split = SplitText.create(h1, { type: 'lines,chars', mask: 'lines', charsClass: 'ch' });
  tl.from(split.chars, { yPercent: 120, rotate: 6, duration: 1.2, stagger: 0.025 })
    .from('[data-fade]', { y: 30, opacity: 0, duration: 1, stagger: 0.12 }, 0.5)
    .from('.chero__vis .dev', { y: 220, opacity: 0, rotate: 4, duration: 1.4, stagger: 0.12 }, 0.45)
    .from('.chero__back', { x: -20, opacity: 0, duration: 0.8 }, 0.2);
  cleanups.push(() => split.revert());
  qa('.chero__vis .dev').forEach((d, i) => gsap.to(d, { yPercent: -18 - i * 8, ease: 'none', scrollTrigger: { trigger: '.chero', start: 'top top', end: 'bottom top', scrub: true } }));
  gsap.to('.chero__bg', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.chero', start: 'top top', end: 'bottom top', scrub: true } });

  // word fills
  qa('[data-words]').forEach((p) => gsap.to(qa('.w', p), { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 50%', scrub: 0.6 } }));
  gsap.from(qa('.pts li'), { opacity: 0, y: 30, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: '.pts', start: 'top 85%' } });
  gsap.from(qa('.cstep'), { y: 80, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.csteps', start: 'top 85%' } });
  gsap.from(qa('.sol'), { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.solutions', start: 'top 85%' } });
  qa('.blocks__title .line > span').forEach((s) => gsap.from(s, { yPercent: 110, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: s, start: 'top 90%' } }));

  // tall phone content scrolls inside the frame
  qa('[data-ph].is-tall').forEach((ph) => {
    const im = q('img', ph);
    const calc = () => Math.max(0, im.offsetHeight - ph.clientHeight);
    gsap.to(im, { y: () => -calc(), ease: 'none', scrollTrigger: { trigger: ph, start: 'top 85%', end: 'bottom 15%', scrub: 0.8, invalidateOnRefresh: true } });
  });
  // phones parallax / reveal
  qa('.phones').forEach((row) => {
    qa('.pw', row).forEach((pw, i) => {
      gsap.from(pw, { y: 120, opacity: 0, rotate: i % 2 ? 4 : -4, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: row, start: 'top 82%' }, delay: i * 0.08 });
      gsap.to(pw, { y: i % 2 ? -50 : 30, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
  // kiosks
  qa('.kiosks').forEach((row) => qa('.kw', row).forEach((k, i) => {
    gsap.from(k, { y: 120, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: k, start: 'top 92%' } });
    gsap.to(k, { y: i % 2 ? -40 : 20, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true } });
  }));
  // browsers: pin and scroll the page inside
  qa('[data-br]').forEach((br) => {
    const vp = q('.browser__vp', br), im = q('img', vp);
    if (br.classList.contains('still')) {
      gsap.from(br, { y: 100, opacity: 0, scale: 0.96, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: br, start: 'top 88%' } });
      return;
    }
    const dist = () => Math.max(0, im.offsetHeight - vp.clientHeight);
    gsap.from(br, { y: 100, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: br, start: 'top 90%' } });
    gsap.to(im, { y: () => -dist(), ease: 'none', scrollTrigger: { trigger: br, start: 'center center', end: () => '+=' + Math.round(dist() * (mobile ? 0.5 : 0.6)), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
  });
  // boards: pin and pan sideways, or fit
  qa('[data-board]').forEach((sec) => {
    const track = q('.board__track', sec), im = q('img', track);
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const setup = () => {
      if (innerWidth > im.offsetWidth + 160) { sec.classList.add('board--fit'); sec.style.height = 'auto'; sec.style.padding = '8vh var(--pad)'; q('.board__hint', sec).style.display = 'none'; gsap.from(im, { scale: 0.9, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 80%' } }); return; }
      gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true } });
    };
    if (im.complete) setup(); else im.addEventListener('load', () => { setup(); ScrollTrigger.refresh(); }, { once: true });
  });
  // tabs
  qa('[data-tabs]').forEach((sec) => {
    const vp = q('.tabs__vp', sec), bar = q('.browser__bar span', sec), folder = q('img', vp).getAttribute('src').split('/').slice(0, -1).join('/');
    gsap.from(q('.browser', sec), { y: 100, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 80%' } });
    qa('.tabs button', sec).forEach((btn) => btn.addEventListener('click', () => {
      qa('.tabs button', sec).forEach((b) => b.classList.toggle('is-on', b === btn));
      const imEl = q('img', vp);
      gsap.to(imEl, { opacity: 0, duration: 0.2, onComplete: () => {
        imEl.removeAttribute('height'); imEl.removeAttribute('width');
        imEl.src = `${folder}/${btn.dataset.file}`; vp.scrollTop = 0; bar.textContent = btn.textContent;
        imEl.onload = () => gsap.to(imEl, { opacity: 1, duration: 0.4 });
      } });
    }));
  });
  // lightbox for boards
  const open = (src) => {
    const lb = document.createElement('div');
    lb.style.cssText = 'position:fixed;inset:0;z-index:99;background:rgba(10,10,12,.94);overflow:auto;padding:5vh 3vw;cursor:zoom-out;opacity:0';
    lb.setAttribute('data-lenis-prevent', '');
    lb.innerHTML = `<img src="${src}" style="max-width:none;height:88vh;width:auto;display:block;margin:0 auto;border-radius:14px"/><span class="mono" style="position:fixed;top:20px;right:26px;color:#fff">Close ✕</span>`;
    document.body.appendChild(lb); lenis.stop();
    gsap.to(lb, { opacity: 1, duration: 0.3 });
    const close = () => gsap.to(lb, { opacity: 0, duration: 0.25, onComplete: () => { lb.remove(); lenis.start(); } });
    lb.addEventListener('click', close);
    const esc = (e) => { if (e.key === 'Escape') { close(); window.removeEventListener('keydown', esc); } };
    window.addEventListener('keydown', esc);
  };
  qa('[data-zoom]').forEach((z) => z.addEventListener('click', () => open(q('img', z).src)));

  // impact counters
  qa('[data-n]').forEach((el) => {
    const m = /^(\d+(?:\.\d+)?)(%|\+)?$/.exec(el.dataset.n); const end = parseFloat(m[1]), suf = m[2] || '', dec = m[1].includes('.') ? m[1].split('.')[1].length : 0; const o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => (el.textContent = o.v.toFixed(dec) + suf) });
  });
  gsap.from(qa('.imp'), { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.impact__grid', start: 'top 85%' } });

  return tl;
}
