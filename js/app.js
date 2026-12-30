/* =========================================================
   Happy New Year 2027 — Multi-Page & Multi-Language App
   Supports English (en), Hinglish (hinglish), Hindi (hi)
   ========================================================= */

(function () {
  const DATA = window.NY2027_DATA;
  const I18N = window.NY2027_I18N;
  const TRACKER = window.NY2027Tracker;
  const LANGS = ['en', 'hinglish', 'hi'];
  const STATE_KEYS = [
    'lang', 'cat', 'from', 'to', 'note', 'att', 'cq', 'ca',
    'a1', 'a2', 'track', 'a3', 'a4', 'a5', 'a6', 'a7', 'sound'
  ];

  const SVG_ICONS = {
    users: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
    camera: '<svg viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    message: '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>',
    compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    coffee: '<svg viewBox="0 0 24 24"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>',
    star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    flame: '<svg viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    zap: '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    music: '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
  };

  function getIconSvg(name) {
    return SVG_ICONS[name] || SVG_ICONS.sparkles;
  }

  function readState() {
    const params = new URLSearchParams(window.location.search);
    const state = {};
    let hasQuery = false;

    STATE_KEYS.forEach((key) => {
      if (params.has(key)) {
        state[key] = params.get(key);
        hasQuery = true;
      }
    });

    try {
      const saved = JSON.parse(localStorage.getItem('ny2027_state') || '{}');
      STATE_KEYS.forEach((key) => {
        if (!state[key] && saved[key] && !hasQuery) {
          state[key] = saved[key];
        } else if (!state[key] && (key === 'sound' || key === 'lang' || key === 'ca') && saved[key]) {
          state[key] = saved[key];
        }
      });
    } catch (_) {}

    if (!LANGS.includes(state.lang)) {
      state.lang = 'en';
    }
    if (state.sound !== 'off') {
      state.sound = 'on';
    }
    if (!state.cat || !DATA.categories[state.cat]) {
      state.cat = '';
    }
    if (state.att && !DATA.attachmentTypes[state.att]) {
      state.att = '';
    }
    return state;
  }

  function saveState(state) {
    try {
      localStorage.setItem('ny2027_state', JSON.stringify(state));
    } catch (_) {}
  }

  function buildUrl(page, updates = {}, baseState = null) {
    const merged = Object.assign({}, baseState || readState(), updates);
    const params = new URLSearchParams();
    STATE_KEYS.forEach((key) => {
      if (merged[key] !== undefined && merged[key] !== null && merged[key] !== '') {
        params.set(key, merged[key]);
      }
    });
    const qs = params.toString();
    return qs ? `${page}?${qs}` : page;
  }

  function goToPage(page, updates = {}, delayMs = 260) {
    const current = readState();
    const merged = Object.assign({}, current, updates);
    saveState(merged);
    const target = buildUrl(page, updates, current);
    setTimeout(() => {
      window.location.href = target;
    }, delayMs);
  }

  function t(lang) {
    return (I18N && I18N.ui[lang]) || I18N.ui.en;
  }

  function getLocalizedCategories(lang) {
    const overrides = lang !== 'en' && I18N.content[lang] ? I18N.content[lang].categories : null;
    const out = {};
    Object.keys(DATA.categories).forEach((k) => {
      out[k] = Object.assign({}, DATA.categories[k], overrides && overrides[k] ? overrides[k] : {});
    });
    return out;
  }

  function getLocalizedAttachmentTypes(lang) {
    const overrides = lang !== 'en' && I18N.content[lang] ? I18N.content[lang].attachmentTypes : null;
    const out = {};
    Object.keys(DATA.attachmentTypes).forEach((k) => {
      out[k] = Object.assign({}, DATA.attachmentTypes[k], overrides && overrides[k] ? overrides[k] : {});
    });
    return out;
  }

  function getLocalizedGroup(groupKey, cat, lang) {
    const base = DATA[groupKey] && DATA[groupKey][cat];
    if (!base) return null;
    if (lang === 'en' || !I18N.content[lang] || !I18N.content[lang][groupKey]) {
      return base;
    }
    const ov = I18N.content[lang][groupKey][cat];
    if (!ov) return base;
    if (typeof base === 'string') return ov;

    const merged = Object.assign({}, base);
    if (ov.title) merged.title = ov.title;
    if (ov.subtitle) merged.subtitle = ov.subtitle;

    if (base.reactions && ov.reactions) {
      merged.reactions = {};
      Object.keys(base.reactions).forEach((rk) => {
        merged.reactions[rk] = Object.assign({}, base.reactions[rk], ov.reactions[rk] || {});
      });
    }

    if (base.options && ov.options) {
      merged.options = base.options.map((opt) => {
        const match = ov.options.find((o) => o.key === opt.key);
        return match ? Object.assign({}, opt, match) : opt;
      });
    }

    if (base.lanterns && ov.lanterns) {
      merged.lanterns = base.lanterns.map((l) => {
        const match = ov.lanterns.find((o) => o.key === l.key);
        return match ? Object.assign({}, l, match) : l;
      });
    }

    return merged;
  }

  function getLocalizedWheelPrizes(cat, lang) {
    if (lang !== 'en' && I18N.content[lang] && I18N.content[lang].wheelPrizes && I18N.content[lang].wheelPrizes[cat]) {
      return I18N.content[lang].wheelPrizes[cat];
    }
    return DATA.wheelPrizes[cat];
  }

  function applyTheme(state) {
    const cats = getLocalizedCategories(state.lang);
    const cat = cats[state.cat];
    if (cat) {
      document.body.setAttribute('data-theme', cat.theme);
    } else {
      document.body.removeAttribute('data-theme');
    }
    const badgeEl = document.getElementById('category-badge');
    if (badgeEl) {
      if (cat) {
        badgeEl.innerHTML = `<span style="display:inline-flex;width:14px;height:14px;">${getIconSvg(cat.icon)}</span> ${escapeHtml(cat.shortLabel)}`;
        badgeEl.style.display = 'inline-flex';
      } else {
        badgeEl.style.display = 'none';
      }
    }
    document.documentElement.lang = state.lang === 'hi' ? 'hi' : 'en';
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function setHtml(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initTopBar(state, onLangChange) {
    const ui = t(state.lang);
    const homeLink = document.getElementById('home-link');
    if (homeLink) {
      homeLink.textContent = ui.brand;
      homeLink.href = buildUrl('index.html', {}, { lang: state.lang, sound: state.sound || '' });
    }

    const createNavBtn = document.getElementById('create-nav-btn');
    if (createNavBtn) {
      const page = document.body.getAttribute('data-page');
      createNavBtn.textContent = page === 'category' ? ui.sendLinkNav : ui.sendWishNav;
      createNavBtn.href = buildUrl('create.html', {}, { lang: state.lang, sound: state.sound || '' });
    }

    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
      const page = document.body.getAttribute('data-page');
      restartBtn.textContent = page === 'wish' ? ui.tryAnotherCatNav : ui.switchCatNav;
      restartBtn.onclick = (e) => {
        e.preventDefault();
        const cur = readState();
        saveState({ lang: cur.lang, sound: cur.sound || 'off' });
        window.location.href = buildUrl('category.html', {}, { lang: cur.lang, sound: cur.sound || 'off' });
      };
    }

    const playNavBtn = document.getElementById('play-nav-btn');
    if (playNavBtn) {
      playNavBtn.textContent = ui.playJourneyNav;
      playNavBtn.href = buildUrl('category.html', {}, { lang: state.lang, sound: state.sound || '' });
    }

    const topActions = document.querySelector('.top-actions');
    if (topActions) {
      let switcher = document.getElementById('top-lang-switcher');
      if (!switcher) {
        switcher = document.createElement('div');
        switcher.id = 'top-lang-switcher';
        switcher.className = 'lang-switcher';
        switcher.setAttribute('aria-label', 'Language switcher');
        switcher.innerHTML = `
          <button type="button" class="lang-btn" data-lang="en">EN</button>
          <button type="button" class="lang-btn" data-lang="hinglish">Hinglish</button>
          <button type="button" class="lang-btn" data-lang="hi">हिंदी</button>
        `;
        topActions.prepend(switcher);
      }

      switcher.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === state.lang);
        btn.onclick = () => onLangChange(btn.dataset.lang);
      });
    }

    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn && window.SoundEngine) {
      const updateBtn = (isOn) => {
        const curUi = t(readState().lang);
        soundBtn.textContent = isOn ? curUi.musicOn : curUi.musicOff;
        soundBtn.classList.toggle('active', isOn);
      };

      const initialOn = state.sound !== 'off';
      updateBtn(initialOn);
      if (initialOn) {
        window.SoundEngine.setEnabled(true);
      }

      if (initialOn && !window.__nyAudioUnlockBound) {
        window.__nyAudioUnlockBound = true;
        const unlock = () => {
          const cur = readState();
          if (cur.sound !== 'off') {
            window.SoundEngine.setEnabled(true);
          }
          document.removeEventListener('pointerdown', unlock);
          document.removeEventListener('touchstart', unlock);
          document.removeEventListener('keydown', unlock);
        };
        document.addEventListener('pointerdown', unlock, { passive: true });
        document.addEventListener('touchstart', unlock, { passive: true });
        document.addEventListener('keydown', unlock, { passive: true });
      }

      soundBtn.onclick = () => {
        const nextOn = !window.SoundEngine.enabled;
        window.SoundEngine.setEnabled(nextOn);
        const s = readState();
        s.sound = nextOn ? 'on' : 'off';
        saveState(s);
        updateBtn(nextOn);
        if (nextOn) window.SoundEngine.playChime();
      };
    }
  }

  function triggerOptionFX(cardEl) {
    if (window.FX && cardEl) {
      const rect = cardEl.getBoundingClientRect();
      window.FX.burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
    }
    if (window.SoundEngine && window.SoundEngine.enabled) {
      window.SoundEngine.playChime();
    }
  }

  function getOptionLabel(groupKey, cat, key, lang) {
    const q = getLocalizedGroup(groupKey, cat, lang);
    if (!q) return '';
    const list = q.options || q.lanterns || [];
    const found = list.find((o) => o.key === key);
    return found ? found.title : '';
  }

  function injectQuestionAttachmentCard(state) {
    const card = document.querySelector('.glass-card');
    const anchor = document.getElementById('options-grid') || document.getElementById('lantern-grid');
    if (!card || !anchor) return;

    const existing = document.getElementById('question-attachment-preview');
    if (existing) existing.remove();

    const page = document.body.getAttribute('data-page');
    const ui = t(state.lang);
    const attType = state.att || (state.note ? 'envelope' : '');

    // Show attachment preview on vibe (step 2) or when sender attached a custom question/voucher/memory
    if (!attType && !state.cq && !state.note) return;
    if (attType === 'envelope' && page !== 'vibe') return;
    if (attType !== 'question' && page !== 'vibe') return;

    const types = getLocalizedAttachmentTypes(state.lang);
    const typeInfo = types[attType] || types.memory;
    const fromLabel = state.from ? escapeHtml(state.from) : 'Sender';
    const bodyText = state.cq
      ? escapeHtml(state.cq)
      : (attType !== 'envelope' && state.note ? escapeHtml(state.note) : ui.attachDefaults[attType || 'memory']);

    const box = document.createElement('div');
    box.id = 'question-attachment-preview';
    box.className = 'question-attachment-card';
    box.innerHTML = `
      <div class="question-attachment-header">
        <span class="question-attachment-badge">
          <span class="attach-icon-badge" style="width:28px;height:28px;border-radius:8px;">${getIconSvg(typeInfo.icon)}</span>
          ${escapeHtml(ui.attachLabels[attType] || typeInfo.title)}
        </span>
        <span class="question-attachment-sender">From ${fromLabel}</span>
      </div>
      <div class="question-attachment-body">${bodyText}</div>
      ${attType === 'question' ? `
        <div class="custom-reply-row">
          <input id="custom-question-reply-input" class="custom-reply-input" type="text" placeholder="${escapeHtml(ui.customAnswerPlaceholder)}" value="${escapeHtml(state.ca || '')}" />
          <button id="custom-question-reply-btn" type="button" class="pill-btn" data-track="attachment_reply">Save Reply</button>
        </div>
        <div id="custom-reply-status" style="font-size:0.8rem;color:var(--accent-3);display:none;"></div>
      ` : ''}
    `;

    card.insertBefore(box, anchor);

    if (attType === 'question') {
      const inp = document.getElementById('custom-question-reply-input');
      const saveBtn = document.getElementById('custom-question-reply-btn');
      const statusEl = document.getElementById('custom-reply-status');
      const persistReply = () => {
        const cur = readState();
        cur.ca = inp.value.trim();
        saveState(cur);
        if (TRACKER && cur.ca) {
          TRACKER.trackClick({
            event_type: 'attachment_reply',
            element_id: 'custom-question-reply-btn',
            element_text: cur.ca,
            category: cur.cat,
            lang: cur.lang,
          });
        }
        if (statusEl && cur.ca) {
          statusEl.textContent = ui.customAnswerSaved;
          statusEl.style.display = 'block';
        }
      };
      if (saveBtn) saveBtn.addEventListener('click', persistReply);
      if (inp) inp.addEventListener('change', persistReply);
    }
  }

  function injectSendAnotherInline(state) {
    const card = document.querySelector('.glass-card');
    if (!card) return;
    let bar = document.getElementById('send-another-inline-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'send-another-inline-bar';
      bar.className = 'send-another-inline';
      card.appendChild(bar);
    }
    const ui = t(state.lang);
    const createHref = buildUrl(
      'create.html',
      { lang: state.lang, from: state.to || '', to: state.from || '', cat: state.cat || 'friend', note: '', att: 'memory', cq: '' },
      { lang: state.lang, sound: state.sound || 'on' }
    );
    bar.innerHTML = `
      <span class="send-another-inline-text">${escapeHtml(ui.sendAnotherInline)}</span>
      <a class="send-another-inline-link" href="${createHref}" data-track="send_another_click">${escapeHtml(ui.sendAnotherInlineBtn)}</a>
    `;
  }

  /* ----------------- Page Renderers ----------------- */

  function renderIndex(state, onLangChange) {
    const ui = t(state.lang);
    const cats = getLocalizedCategories(state.lang);

    setText('home-badge', ui.homeBadge);
    setText('home-title', ui.homeTitle);
    setHtml('home-desc', ui.homeDesc);
    setText('open-creator-btn', ui.homeCreateBtn);
    setText('page-footer', ui.homeFooter);
    setText('lang-hero-label', ui.langLabel);

    document.querySelectorAll('.lang-chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
      btn.onclick = () => onLangChange(btn.dataset.lang);
    });

    const chipsEl = document.getElementById('home-chips');
    if (chipsEl) {
      chipsEl.innerHTML = `
        <span class="chip">${escapeHtml(cats.friend.label)}</span>
        <span class="chip">${escapeHtml(cats.family.label)}</span>
        <span class="chip">${escapeHtml(cats.partner.label)}</span>
        <span class="chip">${escapeHtml(cats.crush.label)}</span>
      `;
    }

    const banner = document.getElementById('shared-banner');
    const startBtn = document.getElementById('start-journey-btn');
    const createBtn = document.getElementById('open-creator-btn');

    if (state.to || state.from || state.cat) {
      const catInfo = cats[state.cat];
      const toName = state.to ? escapeHtml(state.to) : (state.lang === 'hi' ? 'आप' : 'You');
      const fromName = state.from ? escapeHtml(state.from) : (state.lang === 'hi' ? 'आपके अपने' : 'Someone special');
      const catBadge = catInfo ? escapeHtml(catInfo.label) : 'Special 2027 Wish';
      banner.style.display = 'block';
      banner.innerHTML = `
        <div style="font-size:1.12rem;margin-bottom:6px;">${ui.sharedIntro(toName, fromName)}</div>
        <div style="font-size:0.92rem;opacity:0.92;">${ui.sharedSub(catBadge)}</div>
      `;
      if (catInfo) {
        startBtn.href = buildUrl('vibe.html', {}, state);
        startBtn.textContent = ui.sharedStartBtn(catInfo.shortLabel);
      } else {
        startBtn.href = buildUrl('category.html', {}, state);
        startBtn.textContent = ui.homeStartBtn;
      }
    } else {
      banner.style.display = 'none';
      startBtn.href = buildUrl('category.html', {}, state);
      startBtn.textContent = ui.homeStartBtn;
    }

    if (createBtn) {
      createBtn.href = buildUrl('create.html', {}, state);
    }

    if (window.FX && !window.__nyIndexBurst) {
      window.__nyIndexBurst = true;
      setTimeout(() => window.FX.launchRandomFirework(), 400);
    }
  }

  function renderCreate(state) {
    const ui = t(state.lang);
    const cats = getLocalizedCategories(state.lang);
    const attachTypes = getLocalizedAttachmentTypes(state.lang);

    setText('create-badge', ui.createBadge);
    setText('create-title', ui.createTitle);
    setText('create-desc', ui.createDesc);
    setText('label-from', ui.labelFrom);
    setText('label-to', ui.labelTo);
    setText('label-cat', ui.labelCat);
    setText('label-attach', ui.labelAttach);
    setText('label-note', ui.labelNote);
    setText('generate-btn', ui.generateBtn);
    setText('prev-step-btn', ui.backHome);
    setText('link-ready-title', ui.linkReady);
    setText('copy-link-btn', ui.copyBtn);
    setText('whatsapp-share-btn', ui.waBtn);
    setText('preview-link-btn', ui.previewBtn);
    setText('page-footer', ui.createFooter);

    const form = document.getElementById('creator-form');
    const fromInput = document.getElementById('sender-name');
    const toInput = document.getElementById('receiver-name');
    const catSelect = document.getElementById('wish-category');
    const noteInput = document.getElementById('secret-note');
    const attachGrid = document.getElementById('attachment-type-grid');
    const attachInput = document.getElementById('attachment-type-input');
    const customQGroup = document.getElementById('custom-prompt-group');
    const customQLabel = document.getElementById('label-custom-prompt');
    const customQInput = document.getElementById('custom-prompt-input');
    const outBox = document.getElementById('link-output-box');
    const urlDisplay = document.getElementById('generated-url');
    const copyBtn = document.getElementById('copy-link-btn');
    const whatsappBtn = document.getElementById('whatsapp-share-btn');
    const previewBtn = document.getElementById('preview-link-btn');

    fromInput.placeholder = ui.phFrom;
    toInput.placeholder = ui.phTo;
    noteInput.placeholder = ui.phNote;

    const currentCatVal = catSelect.value || state.cat || 'friend';
    catSelect.innerHTML = Object.values(cats)
      .map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`)
      .join('');
    catSelect.value = currentCatVal;

    const selectedAtt = (attachInput && attachInput.value) || state.att || 'memory';
    if (attachInput) attachInput.value = selectedAtt;

    const updateCustomPromptVisibility = (attId) => {
      if (!customQGroup || !customQLabel || !customQInput) return;
      const latestUi = t(readState().lang);
      if (attId === 'question') {
        customQGroup.style.display = 'flex';
        customQLabel.textContent = latestUi.labelCustomQ;
        customQInput.placeholder = latestUi.phCustomQ;
      } else if (attId === 'voucher') {
        customQGroup.style.display = 'flex';
        customQLabel.textContent = latestUi.labelVoucher;
        customQInput.placeholder = latestUi.phVoucher;
      } else {
        customQGroup.style.display = 'none';
      }
    };

    if (attachGrid) {
      attachGrid.innerHTML = Object.values(attachTypes)
        .map((at) => `
          <button type="button" class="attach-type-card ${selectedAtt === at.id ? 'selected' : ''}" data-attach="${at.id}" data-track="attachment_type_select">
            <span class="attach-icon-badge">${getIconSvg(at.icon)}</span>
            <span>
              <div class="attach-type-title">${escapeHtml(at.title)}</div>
              <div class="attach-type-desc">${escapeHtml(at.desc)}</div>
            </span>
          </button>
        `)
        .join('');

      attachGrid.querySelectorAll('.attach-type-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-attach');
          if (attachInput) attachInput.value = id;
          attachGrid.querySelectorAll('.attach-type-card').forEach((b) => b.classList.toggle('selected', b === btn));
          updateCustomPromptVisibility(id);
        });
      });
      updateCustomPromptVisibility(selectedAtt);
    }

    if (!window.__nyCreateInit) {
      window.__nyCreateInit = true;
      if (state.from) fromInput.value = state.from;
      if (state.to) toInput.value = state.to;
      if (state.note) noteInput.value = state.note;
      if (state.cq && customQInput) customQInput.value = state.cq;

      catSelect.addEventListener('change', () => {
        document.body.setAttribute('data-theme', catSelect.value || '');
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const latest = readState();
        const latestUi = t(latest.lang);
        const chosenAtt = (attachInput && attachInput.value) || 'memory';
        const chosenCq = customQInput && (chosenAtt === 'question' || chosenAtt === 'voucher')
          ? customQInput.value.trim()
          : '';

        const newState = {
          lang: latest.lang,
          from: fromInput.value.trim() || 'Well-Wisher',
          to: toInput.value.trim() || 'Friend',
          cat: catSelect.value || 'friend',
          att: chosenAtt,
          cq: chosenCq,
          note: noteInput.value.trim(),
          sound: latest.sound || 'on'
        };
        saveState(newState);

        const base = window.location.href.split('?')[0].replace(/create\.html$/i, 'index.html');
        const params = new URLSearchParams();
        params.set('lang', newState.lang);
        params.set('from', newState.from);
        params.set('to', newState.to);
        params.set('cat', newState.cat);
        if (newState.att) params.set('att', newState.att);
        if (newState.cq) params.set('cq', newState.cq);
        if (newState.note) params.set('note', newState.note);
        const fullUrl = `${base}?${params.toString()}`;

        urlDisplay.textContent = fullUrl;
        outBox.classList.add('visible');
        previewBtn.href = `vibe.html?${params.toString()}&sound=${newState.sound}`;

        const shareMsg =
          newState.lang === 'hi'
            ? `नया साल 2027 मुबारक हो, ${newState.to}! मैंने आपके लिए एक खास मल्टी-पेज विश बनाई है — सवालों के जवाब दें और अपना सरप्राइज़ देखें: ${fullUrl}`
            : newState.lang === 'hinglish'
              ? `Happy New Year 2027, ${newState.to}! Maine tumhare liye ek interactive New Year surprise banaya hai — questions ke jawab do aur apni wish kholo: ${fullUrl}`
              : `Happy New Year 2027, ${newState.to}! I made an interactive multi-page New Year surprise for you — answer the questions to unlock your personal wish: ${fullUrl}`;

        whatsappBtn.href = `https://wa.me/?text=${encodeURIComponent(shareMsg)}`;
        copyBtn.textContent = latestUi.copyBtn;

        if (TRACKER) {
          TRACKER.trackClick({
            event_type: 'create_wish_link',
            element_id: 'generate-btn',
            element_text: `${newState.from} -> ${newState.to} (${newState.att})`,
            category: newState.cat,
            lang: newState.lang,
            metadata: { attachment_type: newState.att },
          });
        }

        if (window.FX) window.FX.confettiShower(45);
        if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playFanfare();
      });

      copyBtn.addEventListener('click', () => {
        const latestUi = t(readState().lang);
        const text = urlDisplay.textContent;
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = latestUi.copiedBtn;
            setTimeout(() => (copyBtn.textContent = t(readState().lang).copyBtn), 2200);
          }).catch(() => prompt('Copy your shareable link:', text));
        } else {
          prompt('Copy your shareable link:', text);
        }
      });
    }
  }

  function renderCategory(state) {
    const ui = t(state.lang);
    const cats = getLocalizedCategories(state.lang);

    setText('step-meta', ui.catStep);
    setText('cat-badge-title', ui.catBadgeTitle);
    setText('cat-title', ui.catTitle);
    setText('cat-desc', ui.catDesc);
    setText('prev-step-btn', ui.back);
    setText('page-footer', ui.catFooter);

    const grid = document.getElementById('category-grid');
    grid.innerHTML = '';
    Object.values(cats).forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card' + (state.cat === cat.id ? ' selected' : '');
      btn.setAttribute('data-track', 'category_select');
      btn.innerHTML = `
        <div class="option-top-row">
          <span class="option-icon-badge">${getIconSvg(cat.icon)}</span>
          <span class="option-attach-pill">${escapeHtml(cat.shortLabel)}</span>
        </div>
        <span class="option-title">${escapeHtml(cat.label)}</span>
        <span class="option-desc">${escapeHtml(cat.tagline)}</span>
      `;
      btn.addEventListener('click', () => {
        btn.classList.add('selected');
        triggerOptionFX(btn);
        if (TRACKER) {
          TRACKER.trackStart(Object.assign({}, state, { cat: cat.id }), cat.id);
        }
        goToPage('vibe.html', {
          cat: cat.id,
          a1: '', a2: '', track: '', a3: '', a4: '', a5: '', a6: '', a7: ''
        });
      });
      grid.appendChild(btn);
    });

    injectSendAnotherInline(state);
  }

  function requireCat(state) {
    if (!state.cat || !DATA.categories[state.cat]) {
      window.location.replace(buildUrl('category.html', {}, state));
      return false;
    }
    return true;
  }

  function renderQuestionPage({
    state,
    groupKey,
    answerKey,
    nextPage,
    metaKey,
    footerKey,
    bannerKey = null,
    reactionGroupKey = null,
    prevAnswerKey = null,
    extraUpdateFn = null
  }) {
    if (!requireCat(state)) return;
    const ui = t(state.lang);
    const cat = state.cat;
    const qData = getLocalizedGroup(groupKey, cat, state.lang);

    if (groupKey === 'q1' && TRACKER) {
      TRACKER.trackStart(state);
    }

    setText('step-meta', ui[metaKey]);
    setText('page-footer', ui[footerKey]);
    setText('prev-step-btn', ui.back);
    if (bannerKey) setHtml('track-banner-text', ui[bannerKey]);

    const titleEl = document.getElementById('q-title');
    const subEl = document.getElementById('q-subtitle');
    const gridEl = document.getElementById('options-grid');
    const reactionBox = document.getElementById('reaction-banner');

    if (titleEl) titleEl.textContent = qData.title;
    if (subEl) subEl.textContent = qData.subtitle;

    if (reactionBox && reactionGroupKey && prevAnswerKey) {
      const prevVal = state[prevAnswerKey];
      const rq = getLocalizedGroup(reactionGroupKey, cat, state.lang);
      const reaction = rq && rq.reactions && rq.reactions[prevVal];
      if (reaction) {
        reactionBox.style.display = 'flex';
        reactionBox.innerHTML = `
          <span class="reaction-icon">${getIconSvg(reaction.icon)}</span>
          <span>${escapeHtml(reaction.text)}</span>
        `;
      }
    }

    injectQuestionAttachmentCard(state);

    gridEl.innerHTML = '';
    qData.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card' + (state[answerKey] === opt.key ? ' selected' : '');
      btn.setAttribute('data-track', 'question_answer');
      const pillText = opt.tag || opt.badge || '';
      btn.innerHTML = `
        <div class="option-top-row">
          <span class="option-icon-badge">${getIconSvg(opt.icon)}</span>
          ${pillText ? `<span class="option-attach-pill">${escapeHtml(pillText)}</span>` : ''}
        </div>
        <span class="option-title">${escapeHtml(opt.title)}</span>
        <span class="option-desc">${escapeHtml(opt.desc)}</span>
      `;
      btn.addEventListener('click', () => {
        btn.classList.add('selected');
        triggerOptionFX(btn);
        if (groupKey === 'q1' && TRACKER) {
          TRACKER.trackStart(state, opt.key);
        }
        const updates = { [answerKey]: opt.key };
        if (extraUpdateFn) Object.assign(updates, extraUpdateFn(opt));
        const dest = typeof nextPage === 'function' ? nextPage(opt) : nextPage;
        goToPage(dest, updates);
      });
      gridEl.appendChild(btn);
    });

    injectSendAnotherInline(state);
  }

  function renderMemoryJar(state) {
    if (!requireCat(state)) return;
    const ui = t(state.lang);
    const cat = state.cat;
    const qData = getLocalizedGroup('q5', cat, state.lang);

    setText('step-meta', ui.step6Meta);
    setText('page-footer', ui.step6Footer);
    setText('prev-step-btn', ui.back);
    setText('lantern-next-btn', ui.step6Next);

    document.getElementById('q-title').textContent = qData.title;
    document.getElementById('q-subtitle').textContent = qData.subtitle;

    const grid = document.getElementById('lantern-grid');
    const blessingBox = document.getElementById('lantern-blessing-box');
    const nextBtn = document.getElementById('lantern-next-btn');

    grid.innerHTML = '';
    qData.lanterns.forEach((l) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lantern-card' + (state.a5 === l.key ? ' selected' : '');
      btn.setAttribute('data-track', 'lantern_select');
      btn.innerHTML = `
        <div class="lantern-glow"><span style="display:inline-flex;width:28px;height:28px;color:#160f29;">${getIconSvg(l.icon)}</span></div>
        <div style="font-family:'Fredoka','Noto Sans Devanagari',sans-serif;font-weight:600;font-size:1.02rem;">${escapeHtml(l.title)}</div>
      `;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.lantern-card').forEach((c) => c.classList.remove('selected'));
        btn.classList.add('selected');
        triggerOptionFX(btn);

        const cur = readState();
        saveState(Object.assign({}, cur, { a5: l.key }));

        blessingBox.style.display = 'flex';
        blessingBox.innerHTML = `
          <span class="reaction-icon">${getIconSvg(l.icon)}</span>
          <div><strong>${escapeHtml(l.title)}:</strong> ${escapeHtml(l.blessing)}</div>
        `;
        nextBtn.style.display = 'inline-flex';
        nextBtn.href = buildUrl('wish-style.html', { a5: l.key }, cur);
      });
      grid.appendChild(btn);
    });

    if (state.a5) {
      const pre = qData.lanterns.find((x) => x.key === state.a5);
      if (pre) {
        blessingBox.style.display = 'flex';
        blessingBox.innerHTML = `<span class="reaction-icon">${getIconSvg(pre.icon)}</span><div><strong>${escapeHtml(pre.title)}:</strong> ${escapeHtml(pre.blessing)}</div>`;
        nextBtn.style.display = 'inline-flex';
        nextBtn.href = buildUrl('wish-style.html', { a5: pre.key }, state);
      }
    }

    injectSendAnotherInline(state);
  }

  function renderCountdown(state) {
    if (!requireCat(state)) return;
    const ui = t(state.lang);
    const cat = state.cat;

    setText('step-meta', ui.step9Meta);
    setText('countdown-badge', ui.step9Badge);
    setHtml('countdown-desc', ui.step9Desc);
    setText('spark-btn-text', ui.tapSparkBtn);
    setText('prev-step-btn', ui.back);
    setText('page-footer', ui.step9Footer);

    document.getElementById('q-title').textContent = getLocalizedGroup('q8', cat, state.lang);

    const tapBtn = document.getElementById('spark-tap-btn');
    const tapCountLabel = document.getElementById('spark-tap-label');
    const statusText = document.getElementById('spark-status');

    if (window.__nyTaps === undefined) window.__nyTaps = 0;

    const refreshTapText = () => {
      const curUi = t(readState().lang);
      if (window.__nyTaps === 0) {
        tapCountLabel.textContent = curUi.tapInit;
        statusText.textContent = curUi.tapInitStatus;
      } else if (window.__nyTaps === 1) {
        tapCountLabel.textContent = curUi.tap1Label;
        statusText.textContent = curUi.tap1Status;
      } else if (window.__nyTaps === 2) {
        tapCountLabel.textContent = curUi.tap2Label;
        statusText.textContent = curUi.tap2Status;
      } else {
        tapCountLabel.textContent = curUi.tap3Label;
        statusText.textContent = curUi.tap3Status;
      }
    };
    refreshTapText();

    tapBtn.onclick = () => {
      window.__nyTaps += 1;
      triggerOptionFX(tapBtn);
      refreshTapText();
      if (window.__nyTaps >= 3) {
        if (TRACKER) TRACKER.trackComplete(readState());
        if (window.FX) window.FX.confettiShower(56);
        if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playFanfare();
        goToPage('wish.html', {}, 600);
      }
    };
  }

  function buildPersonalizedLetter(state) {
    const lang = state.lang || 'en';
    const cat = state.cat || 'friend';
    const to = escapeHtml(state.to || (lang === 'hi' ? 'आप' : 'You'));
    const from = escapeHtml(state.from || (lang === 'hi' ? 'आपके अपने' : 'Someone Who Cares'));

    const a1Text = getOptionLabel('q1', cat, state.a1, lang) || '2026';
    const a4Text = getOptionLabel('q4', cat, state.a4, lang) || 'your warmth';
    const a7Text = getOptionLabel('q7', cat, state.a7, lang) || '2027';
    const q5 = getLocalizedGroup('q5', cat, lang);
    const lanternObj = (q5 && q5.lanterns ? q5.lanterns : []).find((l) => l.key === state.a5);
    const tone = state.a6 || 'heartfelt';

    if (lang === 'hi') {
      const hiOpeners = {
        friend: {
          funny: `नया साल 2027 मुबारक हो, ${to}! चेतावनी: 2027 को अभी अंदाज़ा भी नहीं है कि हम कितनी मस्ती करने वाले हैं! ${a1Text} को याद करके आज भी हंसी आ जाती है।`,
          heartfelt: `नया साल 2027 मुबारक हो, ${to}! ${a1Text} के ज़रिए 2026 को इतना सुंदर बनाने के लिए धन्यवाद। आपकी ${a4Text} हर पल को रोशन कर देती है।`,
          hype: `2027 आ गया है, ${to}! 2026 में ${a1Text} के बाद, यह नया साल आपकी बड़ी जीत, तरक्की और शानदार ऊर्जा का साल होने वाला है!`,
          poetic: `जब 2027 के स्वागत में आसमान आतिशबाज़ी से सजे, तब ${to}, हमारी ${a1Text} और आपकी ${a4Text} हमेशा यूं ही चमकती रहे।`
        },
        family: {
          heartfelt: `नया साल 2027 मुबारक हो, प्रिय ${to}! ${a1Text} को याद करके मन कृतज्ञता से भर जाता है। हमारे परिवार की ${a4Text} हर वर्ष का सबसे बड़ा आशीर्वाद है।`,
          joyful: `उमंग और खुशियों से भरा 2027 मुबारक हो, ${to}! ${a1Text} से लेकर घर की हर हंसी तक, यह नया साल दोगुनी खुशियां लेकर आए!`,
          poetic: `नया साल 2027 हमारे घर पर सुबह की सुनहरी धूप की तरह आए, ${to} — जिसमें ${a1Text} की मिठास और ${a4Text} की शक्ति हो।`,
          proud: `नया साल 2027 की हार्दिक शुभकामनाएं, ${to}! ${a1Text} के हर पल के लिए धन्यवाद। आपके लिए उत्तम स्वास्थ्य, गर्व और सफलताओं की कामना!`
        },
        partner: {
          romantic: `नया साल 2027 मुबारक हो, मेरे सबसे खास ${to}! ${a1Text} की हर याद ने 2026 को जादुई बना दिया, और आपकी ${a4Text} से प्यार करना सबसे सुंदर एहसास है।`,
          playful: `हैप्पी 2027, प्यारे ${to}! पूरे साल ${a1Text} और मेरी नटखट बातें झेलने के लिए शुक्रिया! 365 और दिनों की ${a4Text} के लिए तैयार हैं?`,
          poetic: `आधी रात की आतिशबाज़ी थम जाए पर हमारा साथ यूं ही दमकता रहे, ${to}। ${a1Text} से ${a4Text} तक, आप मेरी सबसे सुंदर दुआ हैं।`,
          promise: `नया साल 2027 मुबारक हो, ${to}! ${a1Text} ने साबित किया कि हम हर मौसम में एक-दूसरे के साथ बढ़ने के लिए बने हैं।`
        },
        crush: {
          subtle: `नया साल 2027 मुबारक हो, ${to}! बस इतना कहना था कि ${a1Text} सच में 2026 के सबसे प्यारे पलों में से एक था — और आपकी ${a4Text} आपको बेहद खास बनाती है।`,
          flirty: `नया साल 2027 मुबारक हो, ${to}! एक प्यारा सच: ${a1Text} पूरे साल मेरे दिल में रहा, और आपकी ${a4Text} तो कमाल ही है!`,
          honest: `नया साल 2027 मुबारक हो, ${to}! अब कुछ छुपाना नहीं — ${a1Text} हमेशा मेरा दिन बना देता था, और आपकी ${a4Text} की वजह से आप बेहद खास हैं।`,
          dreamy: `नया साल 2027 मुबारक हो, ${to}! ${a1Text} और ${a4Text} ने साधारण दिनों को भी खास बना दिया। देखते हैं 2027 हमारे लिए क्या जादू लिखता है!`
        }
      };
      const p1 = (hiOpeners[cat] && hiOpeners[cat][tone]) || hiOpeners.friend.heartfelt;
      const p2 = lanternObj
        ? `आपने <strong>${escapeHtml(lanternObj.title)}</strong> चुना: <em>${escapeHtml(lanternObj.blessing)}</em>`
        : `ईश्वर करे 2027 का हर महीना स्वास्थ्य, सुख और सुनहरे अवसरों से भरा हो!`;
      const p3 = `और अपना 2027 का संकल्प याद रखिएगा: <strong>${escapeHtml(a7Text)}</strong>। ढेर सारे प्यार और शुभकामनाओं के साथ — <strong>${from}</strong>!`;
      return { p1, p2, p3, to, from };
    }

    if (lang === 'hinglish') {
      const hgOpeners = {
        friend: {
          funny: `Happy New Year 2027, ${to}! Warning: 2027 ko abhi idea bhi nahi hai ki hum kitni masti karne wale hain! ${a1Text} yaad karke aaj bhi hasi aa jaati hai.`,
          heartfelt: `Happy New Year 2027, ${to}! ${a1Text} ke saath 2026 ko itna special banane ke liye thank you! Tumhari ${a4Text} har jagah roshni bhar deti hai.`,
          hype: `2027 AA GAYA HAI, ${to.toUpperCase()}! 2026 me ${a1Text} ke baad, yeh saal tumhare bade wins aur unstoppable energy ka hoga!`,
          poetic: `Jab 2027 ke aasmaan me fireworks chamkein, ${to}, tab humari ${a1Text} aur tumhari ${a4Text} humesha aise hi chamakti rahe.`
        },
        family: {
          heartfelt: `Happy New Year 2027, dear ${to}! ${a1Text} ko yaad karke dil khushi aur gratitude se bhar jaata hai. Humari family ki ${a4Text} sabse bada aashirwad hai.`,
          joyful: `Cheers to a bright & happy 2027, ${to}! ${a1Text} se lekar ghar ki har hasi tak, yeh naya saal double khushiyan laaye!`,
          poetic: `Dua hai ki 2027 humare ghar me subah ki meethi dhoop ki tarah aaye, ${to} — jisme ${a1Text} ka sukoon aur ${a4Text} ki taqat ho.`,
          proud: `Happy New Year 2027, ${to}! ${a1Text} ke har pal ke liye shukriya! Aapko acchi sehat, garv aur dher saari kamyabi mile!`
        },
        partner: {
          romantic: `Happy New Year 2027, meri jaan ${to}! ${a1Text} ki har memory ne 2026 ko magical bana diya, aur tumhari ${a4Text} se pyaar karna sabse aasaan hai.`,
          playful: `Happy 2027, cutie ${to}! Poore saal ${a1Text} aur mere nakhre jhelne ke liye thanks! 365 aur dino ki ${a4Text} ke liye ready ho?`,
          poetic: `Fireworks toh kuch der me tham jayenge, ${to}, par humara pyaar aur roshan hoga. ${a1Text} se ${a4Text} tak, tum meri sabse pyari dua ho.`,
          promise: `Happy New Year 2027, ${to}! ${a1Text} ne dikha diya ki hum har mod pe saath badhne ke liye bane hain.`
        },
        crush: {
          subtle: `Happy New Year 2027, ${to}! Bas itna kehna tha ki ${a1Text} sach me 2026 ke best moments me se tha — aur tumhari ${a4Text} bahut khaas hai.`,
          flirty: `Happy New Year 2027, ${to}! Fun fact: ${a1Text} poore saal mere dimaag me raha, aur tumhari ${a4Text} toh ekdam unfair level ki cute hai!`,
          honest: `Happy New Year 2027, ${to}! Ab koi chhupana nahi — ${a1Text} humesha mera din bana deta tha, aur tumhari ${a4Text} ki wajah se tum mere favorite ho.`,
          dreamy: `Happy New Year 2027, ${to}! ${a1Text} aur ${a4Text} ne aam dino ko bhi jaadui bana diya. Dekhte hain 2027 humare liye kya likhta hai!`
        }
      };
      const p1 = (hgOpeners[cat] && hgOpeners[cat][tone]) || hgOpeners.friend.heartfelt;
      const p2 = lanternObj
        ? `Aapne <strong>${escapeHtml(lanternObj.title)}</strong> chuna: <em>${escapeHtml(lanternObj.blessing)}</em>`
        : `Dua hai ki 2027 ka har mahina khushiyan, sehat aur pyare surprises laaye!`;
      const p3 = `Aur apna 2027 ka pact yaad rakhna: <strong>${escapeHtml(a7Text)}</strong>. Dher saare pyaar aur wishes ke saath — <strong>${from}</strong>!`;
      return { p1, p2, p3, to, from };
    }

    const trackLabel = state.track === 'heart' ? 'heartfelt warmth' : 'electric excitement';
    const openers = {
      friend: {
        funny: `Happy New Year 2027, ${to}! Warning: 2027 has no idea what kind of chaos we’re about to bring. Looking back at ${a1Text}, nobody else matches our comedy level.`,
        heartfelt: `Happy New Year 2027, ${to}! Having you by my side through ${a1Text} made 2026 genuinely brighter. Thank you for bringing ${a4Text} into every room we share.`,
        hype: `IT’S 2027, ${to.toUpperCase()}! After everything we conquered in 2026 (${a1Text}), this is officially your year of massive wins and unstoppable energy!`,
        poetic: `As the midnight sky bursts into gold for 2027, ${to}, here’s to ${a1Text} and the rare magic of a friendship built on ${a4Text}.`
      },
      family: {
        heartfelt: `Happy New Year 2027, dear ${to}! Thinking about ${a1Text} fills my heart with gratitude. Our family’s ${a4Text} is the greatest blessing any year could bring.`,
        joyful: `Cheers to a bright, joyful 2027, ${to}! From ${a1Text} to every laugh we shared at home, may this new year bring double the smiles and ${trackLabel}!`,
        poetic: `May 2027 open softly like morning sunlight over our home, ${to} — carrying the peace of ${a1Text} and the quiet strength of ${a4Text}.`,
        proud: `Happy New Year 2027, ${to}! Thank you for every moment of ${a1Text}. Wishing you proud milestones, good health, and endless reasons to celebrate!`
      },
      partner: {
        romantic: `Happy New Year 2027, my favorite person ${to}! Every memory of ${a1Text} made 2026 feel like magic, and loving you — with ${a4Text} — is the easiest thing I’ve ever done.`,
        playful: `Happy 2027, cutie ${to}! Thanks for a whole year of ${a1Text} and putting up with me. Ready for 365 more days of ${a4Text}?`,
        poetic: `Midnight fireworks fade, ${to}, but what we have only shines brighter. From ${a1Text} to ${a4Text}, you are my favorite chapter of 2026 — and my whole wish for 2027.`,
        promise: `Happy New Year 2027, ${to}! Through every season, ${a1Text} proved we’re meant to grow side by side. Here’s to protecting our ${a4Text} all year long.`
      },
      crush: {
        subtle: `Happy New Year 2027, ${to}! Just wanted to say ${a1Text} was genuinely one of the brightest parts of 2026 — and ${a4Text} makes you pretty unforgettable.`,
        flirty: `Happy New Year 2027, ${to}! Fun fact: ${a1Text} stayed rent-free in my head all year. Also, ${a4Text}? Totally unfair how effortless you make it look.`,
        honest: `Happy New Year 2027, ${to}! No hiding behind subtle hints anymore — ${a1Text} always made my day, and honestly, ${a4Text} is why you’re my favorite notification.`,
        dreamy: `Happy New Year 2027, ${to}! Between ${a1Text} and ${a4Text}, you turned ordinary days into something sparkling. Let’s see what magic 2027 writes for us.`
      }
    };
    const p1 = (openers[cat] && openers[cat][tone]) || openers.friend.heartfelt;
    const p2 = lanternObj
      ? `You lit the <strong>${escapeHtml(lanternObj.title)}</strong>: <em>${escapeHtml(lanternObj.blessing)}</em>`
      : `May 2027 fill every single month with ${trackLabel}, health, and bright surprises!`;
    const p3 = `And don’t forget the 2027 pact you picked: <strong>${escapeHtml(a7Text)}</strong>. Here’s to making it happen — with love and bright wishes from <strong>${from}</strong>!`;
    return { p1, p2, p3, to, from };
  }

  function renderWish(state) {
    if (!requireCat(state)) return;
    const ui = t(state.lang);
    const cats = getLocalizedCategories(state.lang);
    const cat = cats[state.cat];
    const letter = buildPersonalizedLetter(state);

    if (TRACKER) TRACKER.trackComplete(state);

    setText('step-meta', ui.step10Meta);
    setText('wish-script', ui.wishScript);
    setText('bonus-btn', ui.bonusBtn);
    setText('replay-fx-btn', ui.replayBtn);
    setText('print-card-btn', ui.printBtn);
    setText('send-back-btn', ui.sendBackBtn);
    setText('page-footer', ui.wishFooter);

    document.getElementById('wish-subtitle').innerHTML =
      ui.wishSubtitle(escapeHtml(cat.label), letter.to);

    document.getElementById('wish-letter-body').innerHTML = `
      <p>${letter.p1}</p>
      <p>${letter.p2}</p>
      <p>${letter.p3}</p>
    `;

    const noteBox = document.getElementById('secret-note-box');
    const attType = state.att || (state.note ? 'envelope' : '');
    if (state.note || state.cq || state.ca) {
      noteBox.style.display = 'block';
      const attBadge = attType && ui.attachLabels[attType] ? `<div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent-3);font-weight:700;margin-bottom:4px;">${escapeHtml(ui.attachLabels[attType])}</div>` : '';
      const cqLine = state.cq ? `<div style="margin-bottom:6px;"><strong>${escapeHtml(state.cq)}</strong></div>` : '';
      const noteLine = state.note ? `<div>${escapeHtml(state.note)}</div>` : '';
      const caLine = state.ca ? `<div style="margin-top:8px;color:var(--accent-1);"><strong>Your Reply:</strong> ${escapeHtml(state.ca)}</div>` : '';
      noteBox.innerHTML = `${attBadge}<strong>${ui.secretNoteTitle(letter.from)}</strong><br>${cqLine}${noteLine}${caLine}`;
    } else {
      noteBox.style.display = 'none';
    }

    const chipsEl = document.getElementById('summary-chips');
    const chosenChips = [
      getOptionLabel('q1', state.cat, state.a1, state.lang),
      getOptionLabel('q2', state.cat, state.a2, state.lang),
      getOptionLabel('q4', state.cat, state.a4, state.lang),
      getOptionLabel('q7', state.cat, state.a7, state.lang)
    ].filter(Boolean);

    chipsEl.innerHTML = chosenChips.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join('');

    const bonusBtn = document.getElementById('bonus-btn');
    if (bonusBtn) bonusBtn.href = buildUrl('bonus.html', {}, state);

    const sendAnotherUrl = buildUrl('create.html', {
      lang: state.lang,
      from: state.to || '',
      to: state.from || '',
      cat: state.cat,
      note: '',
      att: 'memory',
      cq: ''
    }, { lang: state.lang, sound: state.sound || '' });

    const sendBackBtn = document.getElementById('send-back-btn');
    if (sendBackBtn) {
      sendBackBtn.href = sendAnotherUrl;
    }

    const sendAnotherCard = document.getElementById('send-another-card');
    if (sendAnotherCard) {
      sendAnotherCard.innerHTML = `
        <div class="question-attachment-badge" style="justify-content:center;margin-bottom:4px;">
          <span class="attach-icon-badge" style="width:28px;height:28px;border-radius:8px;">${getIconSvg('gift')}</span>
          ${escapeHtml(ui.sendAnotherCardBadge)}
        </div>
        <h3>${escapeHtml(ui.sendAnotherCardTitle)}</h3>
        <p>${escapeHtml(ui.sendAnotherCardDesc)}</p>
        <a class="btn-primary" href="${sendAnotherUrl}" data-track="send_another_click">${escapeHtml(ui.sendAnotherCardBtn)}</a>
      `;
    }

    const replayBtn = document.getElementById('replay-fx-btn');
    if (replayBtn) {
      replayBtn.onclick = () => {
        if (window.FX) {
          window.FX.confettiShower(52);
          window.FX.launchRandomFirework();
          setTimeout(() => window.FX.launchRandomFirework(), 260);
        }
        if (window.SoundEngine && window.SoundEngine.enabled) {
          window.SoundEngine.playFanfare();
        }
      };
    }

    const printBtn = document.getElementById('print-card-btn');
    if (printBtn) {
      printBtn.onclick = () => window.print();
    }

    if (!window.__nyWishBurst) {
      window.__nyWishBurst = true;
      if (window.FX) window.FX.startCelebration();
      if (window.SoundEngine && window.SoundEngine.enabled) {
        setTimeout(() => window.SoundEngine.playFanfare(), 250);
      }
    }
  }

  function generateStatusCardBlob({ toName, fortune, rewardHeader, rewardHeadline, rewardSubline, code, lang }) {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext('2d');

      const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
      bg.addColorStop(0, '#161447');
      bg.addColorStop(0.5, '#6a1b5c');
      bg.addColorStop(1, '#0c6b78');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);

      const glow1 = ctx.createRadialGradient(180, 260, 10, 180, 260, 420);
      glow1.addColorStop(0, 'rgba(255, 77, 141, 0.48)');
      glow1.addColorStop(1, 'transparent');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, 1080, 1920);

      const glow2 = ctx.createRadialGradient(880, 1620, 10, 880, 1620, 460);
      glow2.addColorStop(0, 'rgba(0, 245, 212, 0.42)');
      glow2.addColorStop(1, 'transparent');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, 1080, 1920);

      const confettiColors = ['#ffbe0b', '#ff4d8d', '#00f5d4', '#80ed99', '#ffffff'];
      for (let i = 0; i < 75; i++) {
        ctx.fillStyle = confettiColors[i % confettiColors.length];
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.arc((i * 173) % 1080, (i * 251) % 1920, (i % 6) + 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = 'rgba(14, 12, 38, 0.84)';
      ctx.strokeStyle = '#ffbe0b';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(80, 220, 920, 1480, 54);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';

      ctx.fillStyle = '#ffbe0b';
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText('HAPPY NEW YEAR', 540, 355);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 170px sans-serif';
      ctx.fillText('2027', 540, 530);

      if (toName) {
        ctx.fillStyle = '#00f5d4';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText(toName, 540, 610);
      }

      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.roundRect(140, 680, 800, 220, 32);
      ctx.fill();

      ctx.fillStyle = '#ffbe0b';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText(lang === 'hi' ? '2027 लकी स्पिन जैकपॉट' : '2027 LUCKY SPIN JACKPOT', 540, 750);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(fortune, 540, 835);

      ctx.fillStyle = 'rgba(255, 190, 11, 0.2)';
      ctx.strokeStyle = '#00f5d4';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(140, 990, 800, 420, 36);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#00f5d4';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText(rewardHeader, 540, 1070);

      ctx.fillStyle = '#ffbe0b';
      ctx.font = 'bold 82px sans-serif';
      ctx.fillText(rewardHeadline, 540, 1185);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText(rewardSubline, 540, 1255);

      ctx.fillStyle = '#e2e4f6';
      ctx.font = 'bold 34px monospace';
      ctx.fillText(`CODE: ${code}`, 540, 1345);

      ctx.fillStyle = '#ff85a1';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('Spin & claim yours on New Year 2027!', 540, 1560);

      ctx.fillStyle = '#e2e4f6';
      ctx.font = '28px sans-serif';
      ctx.fillText(window.location.origin + window.location.pathname.replace(/bonus\.html$/i, ''), 540, 1625);

      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  function renderBonus(state) {
    const ui = t(state.lang);
    const cat = state.cat && DATA.categories[state.cat] ? state.cat : 'friend';

    setText('bonus-badge', ui.bonusBadge);
    setText('bonus-title', ui.bonusTitle);
    setText('bonus-desc', ui.bonusDesc);
    setText('back-to-wish-btn', ui.backToWishBtn);
    setText('make-new-wish-btn', ui.makeNewWishBtn);
    setText('page-footer', ui.bonusFooter);

    const disc = document.getElementById('wheel-disc');
    const spinBtn = document.getElementById('spin-wheel-btn');
    const quotaPill = document.getElementById('spin-quota-pill');
    const limitNote = document.getElementById('spin-limit-note');
    const resultBox = document.getElementById('fortune-result');
    const historyBox = document.getElementById('rewards-history-box');
    const backWishBtn = document.getElementById('back-to-wish-btn');
    const newWishBtn = document.getElementById('make-new-wish-btn');

    if (backWishBtn) backWishBtn.href = buildUrl('wish.html', {}, state);
    if (newWishBtn) newWishBtn.href = buildUrl('create.html', {}, { lang: state.lang, sound: state.sound || '' });

    const sendAnotherCard = document.getElementById('send-another-card');
    if (sendAnotherCard) {
      const sendAnotherUrl = buildUrl('create.html', {
        lang: state.lang,
        from: state.to || '',
        to: state.from || '',
        cat: state.cat || 'friend',
        note: '',
        att: 'memory',
        cq: ''
      }, { lang: state.lang, sound: state.sound || '' });
      sendAnotherCard.innerHTML = `
        <div class="question-attachment-badge" style="justify-content:center;margin-bottom:4px;">
          <span class="attach-icon-badge" style="width:28px;height:28px;border-radius:8px;">${getIconSvg('gift')}</span>
          ${escapeHtml(ui.sendAnotherCardBadge)}
        </div>
        <h3>${escapeHtml(ui.sendAnotherCardTitle)}</h3>
        <p>${escapeHtml(ui.sendAnotherCardDesc)}</p>
        <a class="btn-primary" href="${sendAnotherUrl}" data-track="send_another_click">${escapeHtml(ui.sendAnotherCardBtn)}</a>
      `;
    }

    if (window.__nyWheelDeg === undefined) window.__nyWheelDeg = 0;
    let spinning = false;

    const bindStatusShareButtons = ({ statusCaption, cardParams, fileName, curUi }) => {
      const copyStatusBtn = document.getElementById('copy-status-btn');
      if (copyStatusBtn) {
        copyStatusBtn.onclick = () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(statusCaption).then(() => {
              copyStatusBtn.textContent = curUi.copiedStatusBtn;
              setTimeout(() => (copyStatusBtn.textContent = t(readState().lang).copyStatusBtn), 2200);
            }).catch(() => prompt('Copy status text:', statusCaption));
          } else {
            prompt('Copy status text:', statusCaption);
          }
        };
      }

      const igBtn = document.getElementById('ig-status-share-btn');
      const noteEl = document.getElementById('status-share-note');
      if (igBtn) {
        igBtn.onclick = async () => {
          const blob = await generateStatusCardBlob(cardParams);
          if (!blob) return;

          const file = new File([blob], fileName, { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
            try {
              await navigator.share({
                files: [file],
                title: 'Happy New Year 2027 Reward',
                text: statusCaption
              });
              return;
            } catch (_) {}
          }

          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1500);

          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(statusCaption).catch(() => {});
          }
          if (noteEl) {
            noteEl.textContent = curUi.statusDownloadedMsg;
            noteEl.style.display = 'block';
          }
        };
      }
    };

    const renderWinCard = () => {
      const win = window.__nyBonusWin;
      if (!win) return;
      const curState = readState();
      const curUi = t(curState.lang);
      const curPrizes = getLocalizedWheelPrizes(cat, curState.lang);
      const picked = curPrizes[win.slice % curPrizes.length];

      if (picked !== '__DAILYBACHAT__' && picked !== '__DAILYEARN99__') {
        resultBox.innerHTML = `
          <div style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-1);font-weight:700;">
            ${escapeHtml(curUi.spinResultTitle)}
          </div>
          <div style="font-family:'Fredoka','Noto Sans Devanagari',sans-serif;font-size:1.5rem;margin-top:6px;">
            ${escapeHtml(picked)}
          </div>
        `;
        resultBox.classList.add('visible');
        return;
      }

      const baseUrl = window.location.href.split('?')[0].replace(/bonus\.html$/i, 'index.html');
      const userLabel = curState.to ? `${curState.to}` : 'New Year 2027 Winner';

      if (picked === '__DAILYEARN99__') {
        const statusCaption =
          curState.lang === 'hi'
            ? `नया साल 2027 मुबारक हो! मुझे मिला DailyEarn99 ऐप / dailyearn99.in पर ₹50 का बोनस (Code: ${win.deCode})! आप भी स्पिन करें और जीतें: ${baseUrl}`
            : curState.lang === 'hinglish'
              ? `Happy New Year 2027! Mujhe mila DailyEarn99 App / dailyearn99.in par ₹50 ka Bonus Amount (Code: ${win.deCode})! Tum bhi spin karo aur jeeto: ${baseUrl}`
              : `Happy New Year 2027! I just won a ₹50 Bonus Amount on DailyEarn99 App / dailyearn99.in (Code: ${win.deCode})! Spin & try your luck here: ${baseUrl}`;

        const waStatusUrl = `https://wa.me/?text=${encodeURIComponent(statusCaption)}`;

        resultBox.innerHTML = `
          <div class="db-reward-box" style="margin-top:0;">
            <div class="db-reward-badge">${escapeHtml(curUi.deRewardBadge)}</div>
            <div class="db-reward-title">${escapeHtml(curUi.deRewardTitle)}</div>
            <div class="db-reward-sub">${curUi.deRewardSub(escapeHtml(win.deCode))}</div>

            <div class="status-share-actions">
              <a class="btn-primary" href="https://dailyearn99.in" target="_blank" rel="noopener" data-track="claim_dailyearn99">${escapeHtml(curUi.claimDeBtn)}</a>
              <a class="btn-secondary" href="${waStatusUrl}" target="_blank" rel="noopener" data-track="share_wa_status">${escapeHtml(curUi.shareWaStatusBtn)}</a>
              <button id="ig-status-share-btn" class="btn-secondary" type="button" data-track="share_ig_status">${escapeHtml(curUi.shareIgStatusBtn)}</button>
              <button id="copy-status-btn" class="btn-secondary" type="button" data-track="copy_status_text">${escapeHtml(curUi.copyStatusBtn)}</button>
            </div>
            <div id="status-share-note" class="status-note" style="display:none;"></div>
          </div>
        `;
        resultBox.classList.add('visible');

        bindStatusShareButtons({
          statusCaption,
          fileName: 'dailyearn99-50rs-2027-status.png',
          curUi,
          cardParams: {
            toName: curState.to || '',
            fortune: 'DailyEarn99 Bonus Won!',
            rewardHeader: 'DAILYEARN99.IN REWARD',
            rewardHeadline: '₹50 BONUS',
            rewardSubline: 'ON DAILYEARN99 APP / WEBSITE',
            code: win.deCode,
            lang: curState.lang
          }
        });
        return;
      }

      const teamClaimMsg =
        curState.lang === 'hi'
          ? `नमस्ते DailyBachat टीम! मैंने Happy New Year 2027 लकी व्हील से ${win.months} महीने का FREE DailyBachat सब्सक्रिप्शन जीता है!\nनाम: ${userLabel}\nकूपन कोड: ${win.code}\nकृपया मेरा सब्सक्रिप्शन एक्टिवेट करें।`
          : curState.lang === 'hinglish'
            ? `Hello DailyBachat Team! Maine Happy New Year 2027 Lucky Wheel se ${win.months} Mahine ka FREE DailyBachat Subscription jeeta hai!\nName: ${userLabel}\nCoupon Code: ${win.code}\nPlease mera subscription activate kar dijiye.`
            : `Hello DailyBachat Team! I won a ${win.months}-Month FREE DailyBachat App Subscription on the Happy New Year 2027 Lucky Wheel!\nName: ${userLabel}\nCoupon Code: ${win.code}\nPlease activate my subscription.`;

      const teamWaUrl = `https://wa.me/917558726131?text=${encodeURIComponent(teamClaimMsg)}`;

      const statusCaption =
        curState.lang === 'hi'
          ? `नया साल 2027 मुबारक हो! मुझे मिला DailyBachat ऐप का ${win.months} महीने का FREE सब्सक्रिप्शन (Code: ${win.code})! आप भी स्पिन करें और जीतें: ${baseUrl}`
          : curState.lang === 'hinglish'
            ? `Happy New Year 2027! Mujhe mila DailyBachat App ka ${win.months} Mahine ka FREE Subscription (Code: ${win.code})! Tum bhi spin karo aur jeeto: ${baseUrl}`
            : `Happy New Year 2027! I just won a ${win.months}-Month FREE DailyBachat App Subscription (Code: ${win.code})! Spin & try your luck here: ${baseUrl}`;

      const waStatusUrl = `https://wa.me/?text=${encodeURIComponent(statusCaption)}`;

      resultBox.innerHTML = `
        <div class="db-reward-box" style="margin-top:0;">
          <div class="db-reward-badge">${escapeHtml(curUi.dbRewardBadge)}</div>
          <div class="db-reward-title">${escapeHtml(curUi.dbRewardTitle(win.months))}</div>
          <div class="db-reward-sub">${curUi.dbRewardSub(escapeHtml(win.code))}</div>

          <div class="status-share-actions">
            <a class="btn-primary" href="${teamWaUrl}" target="_blank" rel="noopener" data-track="claim_dailybachat_wa">${escapeHtml(curUi.sendTeamWaBtn)}</a>
            <a class="btn-secondary" href="${waStatusUrl}" target="_blank" rel="noopener" data-track="share_wa_status">${escapeHtml(curUi.shareWaStatusBtn)}</a>
            <button id="ig-status-share-btn" class="btn-secondary" type="button" data-track="share_ig_status">${escapeHtml(curUi.shareIgStatusBtn)}</button>
            <button id="copy-status-btn" class="btn-secondary" type="button" data-track="copy_status_text">${escapeHtml(curUi.copyStatusBtn)}</button>
          </div>
          <div id="status-share-note" class="status-note" style="display:none;"></div>
        </div>
      `;
      resultBox.classList.add('visible');

      bindStatusShareButtons({
        statusCaption,
        fileName: `dailybachat-2027-${win.months}months-status.png`,
        curUi,
        cardParams: {
          toName: curState.to || '',
          fortune: 'DailyBachat Free Subscription!',
          rewardHeader: 'DAILYBACHAT APP REWARD',
          rewardHeadline: `${win.months} MONTHS FREE`,
          rewardSubline: 'SUBSCRIPTION UNLOCKED!',
          code: win.code,
          lang: curState.lang
        }
      });
    };

    const renderSpinQuotaAndHistory = (status) => {
      const curUi = t(readState().lang);
      const maxSpins = status.max_spins || 3;
      const used = status.spins_used || 0;
      const rem = Math.max(0, maxSpins - used);
      const canSpin = rem > 0;

      if (quotaPill) {
        quotaPill.textContent = curUi.spinsLeftLabel(rem, maxSpins);
        quotaPill.classList.toggle('exhausted', !canSpin);
      }
      if (spinBtn) {
        spinBtn.disabled = !canSpin || spinning;
        spinBtn.textContent = canSpin ? curUi.spinBtn : curUi.spinLimitReachedBtn;
      }
      if (limitNote) {
        if (!canSpin) {
          limitNote.textContent = curUi.spinLimitMsg;
          limitNote.style.display = 'block';
        } else {
          limitNote.style.display = 'none';
        }
      }

      const rewards = Array.isArray(status.rewards) ? status.rewards : [];
      if (historyBox) {
        if (rewards.length > 0) {
          historyBox.style.display = 'block';
          historyBox.innerHTML = `
            <div class="rewards-history-title">${escapeHtml(curUi.yourRewardsTitle)} (${used} / ${maxSpins})</div>
            ${rewards.map((r) => `
              <div class="reward-history-item">
                <span><strong>Spin #${r.spin_number}:</strong> ${escapeHtml(r.reward_label)}</span>
                ${r.reward_code ? `<span class="reward-history-code">${escapeHtml(r.reward_code)}</span>` : ''}
              </div>
            `).join('')}
          `;
        } else {
          historyBox.style.display = 'none';
        }
      }
    };

    if (window.__nyBonusWin) {
      renderWinCard();
    }

    if (TRACKER) {
      TRACKER.fetchSpinStatus().then((status) => {
        window.__nySpinStatus = status;
        renderSpinQuotaAndHistory(status);
      });
    } else {
      renderSpinQuotaAndHistory({ spins_used: 0, max_spins: 3, spins_remaining: 3, can_spin: true, rewards: [] });
    }

    spinBtn.onclick = async () => {
      if (spinning) return;
      const curState = readState();
      const curUi = t(curState.lang);

      if (window.__nySpinStatus && window.__nySpinStatus.spins_remaining <= 0) {
        renderSpinQuotaAndHistory(window.__nySpinStatus);
        return;
      }

      spinning = true;
      spinBtn.disabled = true;
      spinBtn.textContent = curUi.spinningBtn;
      resultBox.classList.remove('visible');

      let spinResp = null;
      if (TRACKER) {
        spinResp = await TRACKER.requestSpin(cat, curState.lang);
      }

      if (spinResp && spinResp.limitReached) {
        spinning = false;
        window.__nySpinStatus = spinResp.status;
        renderSpinQuotaAndHistory(spinResp.status);
        return;
      }

      const curPrizes = getLocalizedWheelPrizes(cat, curState.lang);
      const targetSlice = spinResp && spinResp.spin
        ? Number(spinResp.spin.slice_index) % curPrizes.length
        : Math.floor(Math.random() * curPrizes.length);

      const degPerSlice = 360 / curPrizes.length;
      const targetNormalized = (360 - (targetSlice + 0.5) * degPerSlice + 360) % 360;
      const currentMod = ((window.__nyWheelDeg % 360) + 360) % 360;
      const delta = (targetNormalized - currentMod + 360) % 360;
      window.__nyWheelDeg += 1440 + delta;
      disc.style.transform = `rotate(${window.__nyWheelDeg}deg)`;

      if (window.SoundEngine && window.SoundEngine.enabled) {
        window.SoundEngine.playChime();
      }

      setTimeout(() => {
        const spinData = spinResp && spinResp.spin ? spinResp.spin : {};
        const months = spinData.reward_months || 3;
        const code = spinData.reward_code || `DB2027-${months}M-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

        window.__nyBonusWin = {
          slice: targetSlice,
          months,
          code: spinData.reward_type === 'dailybachat' ? code : `DB2027-${months}M-2027`,
          deCode: spinData.reward_type === 'dailyearn99' ? code : 'DE99-50-2027'
        };

        renderWinCard();
        if (spinResp && spinResp.status) {
          window.__nySpinStatus = spinResp.status;
          renderSpinQuotaAndHistory(spinResp.status);
        }
        if (window.FX) window.FX.confettiShower(48);
        if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playFanfare();
        spinning = false;
        if (window.__nySpinStatus) {
          renderSpinQuotaAndHistory(window.__nySpinStatus);
        } else {
          spinBtn.disabled = false;
          spinBtn.textContent = t(readState().lang).spinBtn;
        }
      }, 3250);
    };

    if (!window.__nyBonusBurst) {
      window.__nyBonusBurst = true;
      if (window.FX) window.FX.startCelebration();
    }
  }

  /* ----------------- Render Dispatcher ----------------- */
  function renderCurrentPage() {
    const state = readState();
    applyTheme(state);

    const onLangChange = (newLang) => {
      if (!LANGS.includes(newLang)) return;
      const cur = readState();
      cur.lang = newLang;
      saveState(cur);

      const newUrl = buildUrl(window.location.pathname.split('/').pop() || 'index.html', { lang: newLang }, cur);
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, '', newUrl);
      }
      renderCurrentPage();
    };

    initTopBar(state, onLangChange);

    const page = document.body.getAttribute('data-page');
    switch (page) {
      case 'index':
        renderIndex(state, onLangChange);
        break;
      case 'create':
        renderCreate(state);
        break;
      case 'category':
        renderCategory(state);
        break;
      case 'vibe':
        renderQuestionPage({ state, groupKey: 'q1', answerKey: 'a1', nextPage: 'feeling.html', metaKey: 'step2Meta', footerKey: 'step2Footer' });
        break;
      case 'feeling':
        renderQuestionPage({
          state,
          groupKey: 'q2',
          answerKey: 'a2',
          metaKey: 'step3Meta',
          footerKey: 'step3Footer',
          reactionGroupKey: 'q2',
          prevAnswerKey: 'a1',
          nextPage: (opt) => opt.nextPage,
          extraUpdateFn: (opt) => ({ track: opt.track })
        });
        break;
      case 'spark-path':
        renderQuestionPage({
          state,
          groupKey: 'q3Spark',
          answerKey: 'a3',
          nextPage: 'compliment.html',
          metaKey: 'step4SparkMeta',
          footerKey: 'step4SparkFooter',
          bannerKey: 'step4SparkBanner'
        });
        break;
      case 'heart-path':
        renderQuestionPage({
          state,
          groupKey: 'q3Heart',
          answerKey: 'a3',
          nextPage: 'compliment.html',
          metaKey: 'step4HeartMeta',
          footerKey: 'step4HeartFooter',
          bannerKey: 'step4HeartBanner'
        });
        break;
      case 'compliment':
        renderQuestionPage({ state, groupKey: 'q4', answerKey: 'a4', nextPage: 'memory-jar.html', metaKey: 'step5Meta', footerKey: 'step5Footer' });
        break;
      case 'memory-jar':
        renderMemoryJar(state);
        break;
      case 'wish-style':
        renderQuestionPage({ state, groupKey: 'q6', answerKey: 'a6', nextPage: 'resolution.html', metaKey: 'step7Meta', footerKey: 'step7Footer' });
        break;
      case 'resolution':
        renderQuestionPage({ state, groupKey: 'q7', answerKey: 'a7', nextPage: 'countdown.html', metaKey: 'step8Meta', footerKey: 'step8Footer' });
        break;
      case 'countdown':
        renderCountdown(state);
        break;
      case 'wish':
        renderWish(state);
        break;
      case 'bonus':
        renderBonus(state);
        break;
      default:
        break;
    }

    const backBtn = document.getElementById('prev-step-btn');
    if (backBtn) {
      let fallback = backBtn.getAttribute('data-fallback');
      if (page === 'compliment') {
        fallback = state.track === 'heart' ? 'heart-path.html' : 'spark-path.html';
      }
      if (fallback) {
        backBtn.href = buildUrl(fallback, {}, state);
      }
      backBtn.onclick = (e) => {
        if (window.history.length > 1) {
          e.preventDefault();
          window.history.back();
        }
      };
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const initialState = readState();
    if (TRACKER) {
      TRACKER.installGlobalClickTracker(readState);
      TRACKER.trackOpen(initialState);
    }

    renderCurrentPage();

    document.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, textarea')) return;
      if (window.FX) window.FX.burstAt(e.clientX, e.clientY, 16);
      if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playPop();
    });
  });
})();
