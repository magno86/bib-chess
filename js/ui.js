// Shared UI bits: top bar, language flags, modals, confetti.

import { LANGS, t, flagSVG } from './i18n.js';
import { getState, update } from './storage.js';
import { play } from './sfx.js';
import { say, repeat, mood } from './bib.js';

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function h(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

export function iconButton(icon, label, onClick, cls = '') {
  const b = h(`<button class="icon-btn ${cls}" aria-label="${label}">${icon}</button>`);
  b.addEventListener('click', (e) => { play('tap'); onClick(e); });
  return b;
}

export function flags(onChange) {
  const wrap = h('<div class="flags"></div>');
  const cur = getState().settings.lang;
  for (const l of LANGS) {
    const b = h(`<button class="flag ${l.id === cur ? 'on' : ''}" aria-label="${l.id}">${flagSVG(l.id)}</button>`);
    b.addEventListener('click', () => {
      if (getState().settings.lang === l.id) { say('langChanged'); return; }
      play('beep');
      update((s) => { s.settings.lang = l.id; });
      document.documentElement.lang = l.id;
      onChange?.();
      say('langChanged');
      mood('happy');
    });
    wrap.appendChild(b);
  }
  return wrap;
}

// Top bar: [left button] [flags] [🔊 repeat] (+ optional extra right buttons)
export function topBar({ left, onLangChange, extra = [] } = {}) {
  const bar = h('<header class="topbar"></header>');
  const l = h('<div class="tb-left"></div>');
  if (left) l.appendChild(left);
  const r = h('<div class="tb-right"></div>');
  extra.forEach((b) => r.appendChild(b));
  r.appendChild(iconButton('🔊', 'repeat', () => repeat(), 'speak-btn'));
  bar.append(l, flags(onLangChange), r);
  return bar;
}

// Simple modal for the parent area. buttons: [{ label, value, primary }]
export function modal(text, buttons = [{ label: t('p_ok'), value: true, primary: true }]) {
  return new Promise((resolve) => {
    const root = document.getElementById('modal-root');
    const box = h(`<div class="modal-back"><div class="modal"><p></p><div class="modal-btns"></div></div></div>`);
    box.querySelector('p').textContent = text;
    const btns = box.querySelector('.modal-btns');
    for (const b of buttons) {
      const el = h(`<button class="btn ${b.primary ? 'primary' : ''}"></button>`);
      el.textContent = b.label;
      el.addEventListener('click', () => { box.remove(); resolve(b.value); });
      btns.appendChild(el);
    }
    root.appendChild(box);
  });
}

export function confirmModal(text) {
  return modal(text, [
    { label: t('p_no'), value: false },
    { label: t('p_yes'), value: true, primary: true },
  ]);
}

export function confetti(n = 40) {
  const colors = ['#ffd23f', '#ff5a7a', '#5ff3ff', '#7ee081', '#c69cff', '#ffb36b'];
  const layer = h('<div class="confetti"></div>');
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.style.left = `${Math.random() * 100}%`;
    c.style.background = colors[i % colors.length];
    c.style.animationDelay = `${Math.random() * 0.5}s`;
    c.style.animationDuration = `${1.6 + Math.random() * 1.2}s`;
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(c);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 3500);
}

export function starsHTML(n, max = 3) {
  let s = '';
  for (let i = 0; i < max; i++) s += `<span class="st ${i < n ? 'on' : ''}">★</span>`;
  return `<span class="stars">${s}</span>`;
}
