import manifest from '../data/manifest.json';

export const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>`;
export const ARROW_L = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>`;
export const ARROW_U = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`;

export const dims = (folder, file) => (manifest[folder] || []).find((x) => x.f === file) || {};
export const url = (folder, file) => `/work/${folder}/${file}`;

export function img(folder, file, { alt = '', eager = false } = {}) {
  const d = dims(folder, file);
  return `<img src="${url(folder, file)}" alt="${alt}" width="${d.w || ''}" height="${d.h || ''}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">`;
}

// A device mock used by hero floats, work cards and case heroes
export function device(t, { eager = false, alt = '' } = {}) {
  const im = img(t.folder, t.file, { alt, eager });
  if (t.kind === 'phone') return `<div class="dev dev--phone"><div class="inner"><div class="phone">${im}</div></div></div>`;
  if (t.kind === 'kiosk') return `<div class="dev dev--kiosk"><div class="inner"><div class="kiosk">${im}</div></div></div>`;
  if (t.kind === 'board') return `<div class="dev dev--board"><div class="inner"><div class="browser"><div class="browser__vp" style="aspect-ratio:${dims(t.folder, t.file).w}/${dims(t.folder, t.file).h}">${im}</div></div></div></div>`;
  return `<div class="dev dev--browser"><div class="inner"><div class="browser"><div class="browser__bar"><i></i><i></i><i></i></div><div class="browser__vp">${im}</div></div></div></div>`;
}

// "text with *serif words* inside" -> spans (multi-word emphasis supported)
export function words(str, cls = 'w') {
  let on = false;
  return str
    .split(/\s+/)
    .map((raw) => {
      const startsOn = raw.startsWith('*');
      const endsOn = /\*[.,!?]*$/.test(raw);
      if (startsOn) on = true;
      const clean = raw.replace(/\*/g, '');
      const out = `<span class="${cls}${on ? ' serif' : ''}">${clean}</span>`;
      if (endsOn) on = false;
      return out;
    })
    .join(' ');
}

export const pad2 = (n) => String(n).padStart(2, '0');
