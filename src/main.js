import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { bySlug, profile } from './data/projects.js';
import * as home from './views/home.js';
import * as cas from './views/case.js';

gsap.registerPlugin(ScrollTrigger);
history.scrollRestoration = 'manual';

const app = document.getElementById('app');
const curtain = document.getElementById('curtain');
const curtainLabel = document.getElementById('curtainLabel');
const cursor = document.getElementById('cursor');
const cursorLabel = cursor.querySelector('.cursor__label');
const nav = document.getElementById('nav');
const menu = document.getElementById('menu');
const burger = document.getElementById('burger');

/* smooth scroll ---------------------------------------------------------- */
const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

/* cursor ---------------------------------------------------------------- */
const cx = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3' });
const cy = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3' });
window.addEventListener('mousemove', (e) => { cx(e.clientX); cy(e.clientY); });
document.addEventListener('mouseover', (e) => {
  const big = e.target.closest('[data-cursor]');
  const link = e.target.closest('a, button, .chip, .step');
  cursor.classList.toggle('is-big', !!big);
  cursor.classList.toggle('is-link', !big && !!link);
  cursorLabel.textContent = big ? big.dataset.cursor : '';
});

/* magnetic bits -------------------------------------------------------- */
document.addEventListener('mousemove', (e) => {
  document.querySelectorAll('.pill, .nav__cta, [data-magnet]').forEach((el) => {
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const near = Math.hypot(dx, dy) < Math.max(r.width, 90);
    gsap.to(el, { x: near ? dx * 0.18 : 0, y: near ? dy * 0.28 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
  });
});

/* nav --------------------------------------------------------------------- */
let pendingScroll = null;
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-go]');
  if (!a) return;
  e.preventDefault();
  const target = a.dataset.go;
  closeMenu();
  if (location.hash.startsWith('#/work/')) { pendingScroll = target; location.hash = '#/'; }
  else lenis.scrollTo('#' + target, { duration: 1.6, offset: target === 'work' ? -10 : 0 });
});
let menuOpen = false;
function closeMenu() { if (!menuOpen) return; menuOpen = false; burger.classList.remove('is-open'); menu.classList.remove('is-open'); gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'power4.inOut' }); lenis.start(); }
burger.addEventListener('click', () => {
  menuOpen = !menuOpen; burger.classList.toggle('is-open', menuOpen); menu.classList.toggle('is-open', menuOpen);
  gsap.to(menu, { clipPath: menuOpen ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)', duration: 0.7, ease: 'power4.inOut' });
  menuOpen ? lenis.stop() : lenis.start();
});

/* views ------------------------------------------------------------------ */
let cleanups = [];
let ctx = null;
let currentIntro = null;

function mount(route) {
  cleanups.forEach((fn) => fn()); cleanups = [];
  ctx && ctx.revert(); ctx = null;
  document.querySelectorAll('.preview').forEach((n) => n.remove());
  const isCase = route.name === 'case';
  app.innerHTML = isCase ? cas.render(route.slug) : home.render();
  document.title = isCase ? `${bySlug[route.slug].title} · ${profile.name}` : `${profile.name} · UI/UX Designer`;
  window.scrollTo(0, 0); lenis.scrollTo(0, { immediate: true, force: true });
  ctx = gsap.context(() => { currentIntro = (isCase ? cas : home).init({ lenis, cleanups }); }, app);
  nav.style.color = '#fff';
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function parse() {
  const m = /^#\/work\/([\w-]+)/.exec(location.hash);
  if (m && bySlug[m[1]]) return { name: 'case', slug: m[1] };
  return { name: 'home' };
}

let busy = false, first = true;
async function route() {
  if (busy) return;
  const r = parse();
  if (first) { first = false; mount(r); return; }
  busy = true;
  const p = r.name === 'case' ? bySlug[r.slug] : null;
  curtain.style.background = p ? p.color : '#0b0b0c';
  curtain.style.color = p ? p.ink : '#fff';
  curtainLabel.textContent = p ? p.short : 'Syed Abdullah Owaisi';
  curtainLabel.style.color = p ? p.ink : '#fff';
  lenis.stop();
  await gsap.fromTo(curtain, { yPercent: 101 }, { yPercent: 0, duration: 0.8, ease: 'power4.inOut' });
  mount(r);
  currentIntro && currentIntro.progress(0);
  if (pendingScroll) { const t = pendingScroll; pendingScroll = null; await new Promise((res) => setTimeout(res, 50)); lenis.scrollTo('#' + t, { immediate: true, force: true }); }
  await gsap.to(curtain, { yPercent: -101, duration: 0.9, ease: 'power4.inOut', delay: 0.15 });
  gsap.set(curtain, { yPercent: 101 });
  lenis.start();
  currentIntro && currentIntro.play();
  busy = false;
  if (location.hash !== lastHash) { lastHash = location.hash; route(); }
}
let lastHash = location.hash;
window.addEventListener('hashchange', () => { lastHash = location.hash; route(); });

/* loader ----------------------------------------------------------------- */
function boot() {
  document.body.classList.add('is-loading');
  const num = document.getElementById('loaderNum'), bar = document.getElementById('loaderBar'), loader = document.getElementById('loader');
  const o = { v: 0 };
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  route();
  const done = Promise.all([fonts, new Promise((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', r)))]).catch(() => {});
  const tl = gsap.timeline();
  tl.to(o, { v: 90, duration: 1.4, ease: 'power2.out', onUpdate: () => { num.textContent = Math.round(o.v); bar.style.transform = `scaleX(${o.v / 100})`; } });
  tl.add(() => { tl.pause(); Promise.race([done, new Promise((r) => setTimeout(r, 4000))]).then(() => tl.play()); });
  tl.to(o, { v: 100, duration: 0.5, ease: 'power2.inOut', onUpdate: () => { num.textContent = Math.round(o.v); bar.style.transform = `scaleX(${o.v / 100})`; } });
  tl.to(loader, { yPercent: -100, duration: 1.1, ease: 'power4.inOut', delay: 0.1 });
  tl.add(() => { document.body.classList.remove('is-loading'); loader.remove(); ScrollTrigger.refresh(); currentIntro && currentIntro.play(); }, '-=0.45');
}
boot();
window.addEventListener('load', () => ScrollTrigger.refresh());
