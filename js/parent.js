// Parent area: language, voice, piece style, progress, backup (export/import), reset.

import { t, LANGS, speechLang, cleanName } from './i18n.js';
import {
  getState, update, buildExport, exportFileName, markBackedUp, parseImport,
  summarize, applyImport, hasUndo, undoImport, resetAll,
} from './storage.js';
import { speak, hasVoiceFor } from './speech.js';
import { h, iconButton, modal, confirmModal } from './ui.js';

function fmtDate(iso) {
  if (!iso) return t('p_never');
  try {
    return new Date(iso).toLocaleDateString(speechLang(), { year: 'numeric', month: 'long', day: 'numeric' });
  } catch { return iso.slice(0, 10); }
}

function seg(options, current, onPick) {
  const wrap = h('<div class="seg"></div>');
  for (const o of options) {
    const b = h(`<button class="${o.value === current ? 'on' : ''}"></button>`);
    b.textContent = o.label;
    b.addEventListener('click', () => {
      wrap.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
      onPick(o.value);
    });
    wrap.appendChild(b);
  }
  return wrap;
}

export function renderParent(root, _params, go) {
  const rerender = () => renderParent(root, {}, go);
  root.innerHTML = '';
  const s = getState();
  const screen = h('<section class="screen parent"></section>');
  const head = h(`<header class="parent-head"><h1></h1></header>`);
  head.querySelector('h1').textContent = t('p_title');
  head.prepend(iconButton('✕', t('p_close'), () => go('home'), 'close-btn'));
  screen.appendChild(head);

  const card = (title) => {
    const c = h('<div class="card"><h2></h2></div>');
    c.querySelector('h2').textContent = title;
    screen.appendChild(c);
    return c;
  };
  const row = (label, control) => {
    const r = h('<div class="row"><span></span></div>');
    r.querySelector('span').textContent = label;
    r.appendChild(control);
    return r;
  };

  // --- The child: name, boy/girl, unlock all planets, Santa's message
  const c0 = card(t('p_child'));
  const nameLabel = h('<span class="field-label"></span>');
  nameLabel.textContent = t('p_name');
  c0.appendChild(nameLabel);
  const nameInput = h('<input class="name-input small" type="text" maxlength="20" autocapitalize="words" spellcheck="false" autocomplete="off">');
  nameInput.value = s.settings.playerName || '';
  nameInput.placeholder = t('name_placeholder');
  nameInput.addEventListener('change', () => {
    const name = cleanName(nameInput.value);
    nameInput.value = name;
    update((st) => { st.settings.playerName = name; st.settings.nameAsked = true; });
    if (name) speak(t('name_nice'));
  });
  c0.appendChild(nameInput);
  c0.appendChild(row(t('p_gender'), seg(
    [{ value: 'm', label: `👦 ${t('p_boy')}` }, { value: 'f', label: `👧 ${t('p_girl')}` }],
    s.settings.gender,
    (v) => update((st) => { st.settings.gender = v; }),
  )));
  c0.appendChild(row(t('p_unlockAll'), seg(
    [{ value: true, label: t('p_on') }, { value: false, label: t('p_off') }],
    s.progress.unlockAll,
    (v) => update((st) => { st.progress.unlockAll = v; }),
  )));
  // "Yes" = Santa's message has not been heard: it plays the next time the app opens.
  c0.appendChild(row(t('p_santaNext'), seg(
    [{ value: true, label: t('p_on') }, { value: false, label: t('p_off') }],
    !s.settings.santaSeen,
    (v) => update((st) => { st.settings.santaSeen = !v; }),
  )));
  const santaBtn = h('<button class="btn"></button>');
  santaBtn.textContent = t('p_santa');
  santaBtn.addEventListener('click', () => go('santa'));
  c0.appendChild(santaBtn);

  // --- Language & look
  const c1 = card(t('p_lang'));
  c1.appendChild(seg(
    LANGS.map((l) => ({ value: l.id, label: { it: 'Italiano', fr: 'Français', en: 'English' }[l.id] })),
    s.settings.lang,
    (v) => { update((st) => { st.settings.lang = v; }); document.documentElement.lang = v; rerender(); },
  ));
  if (!hasVoiceFor(speechLang())) {
    const warn = h('<p class="note warn"></p>');
    warn.textContent = t('p_noVoice');
    c1.appendChild(warn);
  }
  c1.appendChild(row(t('p_style'), seg(
    [{ value: 'robot', label: `🤖 ${t('p_robot')}` }, { value: 'classic', label: `♟ ${t('p_classic')}` }],
    s.settings.pieceStyle,
    (v) => update((st) => { st.settings.pieceStyle = v; }),
  )));

  // --- Voice & sound
  const c2 = card(t('p_voice'));
  const slider = (label, key, min, max, stepv) => {
    const input = h(`<input type="range" min="${min}" max="${max}" step="${stepv}" value="${s.settings[key]}">`);
    input.addEventListener('change', () => update((st) => { st.settings[key] = Number(input.value); }));
    return row(label, input);
  };
  c2.appendChild(slider(t('p_rate'), 'rate', 0.6, 1.4, 0.1));
  c2.appendChild(slider(t('p_pitch'), 'pitch', 0.5, 2, 0.1));
  const test = h('<button class="btn"></button>');
  test.textContent = `🔊 ${t('p_test')}`;
  test.addEventListener('click', () => speak(t('hello')));
  c2.appendChild(test);
  const onOff = (key) => seg(
    [{ value: true, label: t('p_on') }, { value: false, label: t('p_off') }],
    s.settings[key],
    (v) => update((st) => { st.settings[key] = v; }),
  );
  c2.appendChild(row(t('p_sfx'), onOff('sfx')));
  c2.appendChild(row(t('p_text'), onOff('showText')));

  // --- Progress
  const c3 = card(t('p_progress'));
  const sum = h('<p class="summary"></p>');
  sum.textContent = t('p_summary', summarize(s));
  c3.appendChild(sum);

  // --- Backup
  const c4 = card(t('p_backup'));
  const help = h('<p class="note"></p>');
  help.textContent = t('p_backupHelp');
  c4.appendChild(help);
  const last = h('<p class="note"></p>');
  last.textContent = t('p_lastBackup', { date: fmtDate(s.meta.lastBackup) });
  c4.appendChild(last);
  const old = !s.meta.lastBackup || Date.now() - new Date(s.meta.lastBackup).getTime() > 30 * 864e5;
  if (old && Object.keys(s.progress.lessons).length) {
    const r = h('<p class="note warn"></p>');
    r.textContent = `⚠️ ${t('p_remind')}`;
    c4.appendChild(r);
  }

  const btns = h('<div class="btn-col"></div>');
  const exportText = () => JSON.stringify(buildExport(), null, 2);

  const dl = h('<button class="btn primary"></button>');
  dl.textContent = `⬇️ ${t('p_download')}`;
  dl.addEventListener('click', () => {
    const blob = new Blob([exportText()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = exportFileName();
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    markBackedUp();
    rerender();
  });
  btns.appendChild(dl);

  const sh = h('<button class="btn"></button>');
  sh.textContent = `📤 ${t('p_share')}`;
  sh.addEventListener('click', async () => {
    try {
      const file = new File([exportText()], exportFileName(), { type: 'application/json' });
      if (!navigator.canShare || !navigator.canShare({ files: [file] })) {
        await modal(t('p_shareUnsupported'));
        return;
      }
      await navigator.share({ files: [file], title: 'Bib backup' });
      markBackedUp();
      rerender();
    } catch (e) {
      if (e?.name !== 'AbortError') await modal(t('p_shareUnsupported'));
    }
  });
  btns.appendChild(sh);

  const fileInput = h('<input type="file" accept=".json,application/json" hidden>');
  const imp = h('<button class="btn"></button>');
  imp.textContent = `📥 ${t('p_import')}`;
  imp.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', async () => {
    const f = fileInput.files?.[0];
    fileInput.value = '';
    if (!f) return;
    const text = await f.text();
    const res = parseImport(text);
    if (!res.ok) { await modal(t(`p_err_${res.reason}`)); return; }
    // Tidy values coming from the file like a typed name.
    res.data.settings.playerName = cleanName(res.data.settings.playerName);
    if (!['m', 'f', ''].includes(res.data.settings.gender)) res.data.settings.gender = '';
    const sm = t('p_summary', summarize(res.data));
    const g = res.data.settings.gender;
    const player = `${res.data.settings.playerName || '—'}${g === 'f' ? ' 👧' : g === 'm' ? ' 👦' : ''}`;
    const yes = await confirmModal(t('p_importConfirm', { player, summary: sm, date: fmtDate(res.exportedAt) }));
    if (!yes) return;
    applyImport(res.data);
    document.documentElement.lang = getState().settings.lang;
    await modal(t('p_importOk'));
    rerender();
  });
  btns.append(imp, fileInput);

  if (hasUndo()) {
    const un = h('<button class="btn"></button>');
    un.textContent = `↩️ ${t('p_undo')}`;
    un.addEventListener('click', async () => {
      if (undoImport()) {
        document.documentElement.lang = getState().settings.lang;
        await modal(t('p_undoOk'));
      }
      rerender();
    });
    btns.appendChild(un);
  }
  c4.appendChild(btns);

  // --- Other
  const c5 = card(t('p_other'));
  const reset = h('<button class="btn danger"></button>');
  reset.textContent = `🗑️ ${t('p_reset')}`;
  reset.addEventListener('click', async () => {
    if (await confirmModal(t('p_resetConfirm'))) {
      resetAll();
      document.documentElement.lang = getState().settings.lang;
      rerender();
    }
  });
  c5.appendChild(reset);

  const ver = h('<p class="note center">Bib Scacchi · v1</p>');
  screen.appendChild(ver);
  root.appendChild(screen);
}
