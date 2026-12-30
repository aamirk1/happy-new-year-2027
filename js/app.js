/* =========================================================
   Happy New Year 2027 — Multi-Page & Multi-Language App
   Supports English (en), Hinglish (hinglish), Hindi (hi)
   ========================================================= */

(function () {
  const DATA = window.NY2027_DATA;
  const I18N = window.NY2027_I18N;
  const LANGS = ['en', 'hinglish', 'hi'];
  const STATE_KEYS = [
    'lang', 'cat', 'from', 'to', 'note',
    'a1', 'a2', 'track', 'a3', 'a4', 'a5', 'a6', 'a7', 'sound'
  ];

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
        } else if (!state[key] && (key === 'sound' || key === 'lang') && saved[key]) {
          state[key] = saved[key];
        }
      });
    } catch (_) { }

    if (!LANGS.includes(state.lang)) {
      state.lang = 'en';
    }
    if (state.sound !== 'off') {
      state.sound = 'on';
    }
    if (!state.cat || !DATA.categories[state.cat]) {
      state.cat = '';
    }
    return state;
  }

  function saveState(state) {
    try {
      localStorage.setItem('ny2027_state', JSON.stringify(state));
    } catch (_) { }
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

  function goToPage(page, updates = {}, delayMs = 280) {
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

  /* Merge English base data with Hinglish/Hindi translations cleanly */
  function getLocalizedCategories(lang) {
    const overrides = lang !== 'en' && I18N.content[lang] ? I18N.content[lang].categories : null;
    const out = {};
    Object.keys(DATA.categories).forEach((k) => {
      out[k] = Object.assign({}, DATA.categories[k], overrides && overrides[k] ? overrides[k] : {});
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
        badgeEl.innerHTML = `${cat.emoji} ${cat.shortLabel}`;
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

    // Inject / update compact language switcher in top-actions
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

    // Sound toggle button (Auto ON by default)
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

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getOptionLabel(groupKey, cat, key, lang) {
    const q = getLocalizedGroup(groupKey, cat, lang);
    if (!q) return '';
    const list = q.options || q.lanterns || [];
    const found = list.find((o) => o.key === key);
    return found ? `${found.emoji} ${found.title}` : '';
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
        <span class="chip">${cats.friend.emoji} ${cats.friend.label}</span>
        <span class="chip">${cats.family.emoji} ${cats.family.label}</span>
        <span class="chip">${cats.partner.emoji} ${cats.partner.label}</span>
        <span class="chip">${cats.crush.emoji} ${cats.crush.label}</span>
      `;
    }

    const banner = document.getElementById('shared-banner');
    const startBtn = document.getElementById('start-journey-btn');
    const createBtn = document.getElementById('open-creator-btn');

    if (state.to || state.from || state.cat) {
      const catInfo = cats[state.cat];
      const toName = state.to ? escapeHtml(state.to) : (state.lang === 'hi' ? 'आप' : 'You');
      const fromName = state.from ? escapeHtml(state.from) : (state.lang === 'hi' ? 'आपके अपने' : 'Someone special');
      const catBadge = catInfo ? `${catInfo.emoji} ${catInfo.label}` : 'Special 2027 Wish';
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

    setText('create-badge', ui.createBadge);
    setText('create-title', ui.createTitle);
    setText('create-desc', ui.createDesc);
    setText('label-from', ui.labelFrom);
    setText('label-to', ui.labelTo);
    setText('label-cat', ui.labelCat);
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
      .map((c) => `<option value="${c.id}">${c.emoji} ${c.label}</option>`)
      .join('');
    catSelect.value = currentCatVal;

    if (!window.__nyCreateInit) {
      window.__nyCreateInit = true;
      if (state.from) fromInput.value = state.from;
      if (state.to) toInput.value = state.to;
      if (state.note) noteInput.value = state.note;

      catSelect.addEventListener('change', () => {
        document.body.setAttribute('data-theme', catSelect.value || '');
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const latest = readState();
        const latestUi = t(latest.lang);
        const newState = {
          lang: latest.lang,
          from: fromInput.value.trim() || 'Well-Wisher',
          to: toInput.value.trim() || 'Friend',
          cat: catSelect.value || 'friend',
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
        if (newState.note) params.set('note', newState.note);
        const fullUrl = `${base}?${params.toString()}`;

        urlDisplay.textContent = fullUrl;
        outBox.classList.add('visible');
        previewBtn.href = `vibe.html?${params.toString()}&sound=${newState.sound}`;

        const shareMsg =
          newState.lang === 'hi'
            ? `🎆 नया साल 2027 मुबारक हो, ${newState.to}! मैंने आपके लिए एक खास मल्टी-पेज विश बनाई है—सवालों के जवाब दें और अपना सरप्राइज़ देखें: ${fullUrl}`
            : newState.lang === 'hinglish'
              ? `🎆 Happy New Year 2027, ${newState.to}! Maine tumhare liye ek interactive New Year surprise banaya hai—questions ke jawab do aur apni wish kholo: ${fullUrl}`
              : `🎆 Happy New Year 2027, ${newState.to}! I made an interactive multi-page New Year surprise for you—answer the questions to unlock your personal wish: ${fullUrl}`;

        whatsappBtn.href = `https://wa.me/?text=${encodeURIComponent(shareMsg)}`;
        copyBtn.textContent = latestUi.copyBtn;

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
      btn.innerHTML = `
        <span class="option-emoji">${cat.emoji}</span>
        <span class="option-title">${cat.label}</span>
        <span class="option-desc">${cat.tagline}</span>
        <span class="option-tag">${cat.shortLabel}</span>
      `;
      btn.addEventListener('click', () => {
        btn.classList.add('selected');
        triggerOptionFX(btn);
        goToPage('vibe.html', {
          cat: cat.id,
          a1: '', a2: '', track: '', a3: '', a4: '', a5: '', a6: '', a7: ''
        });
      });
      grid.appendChild(btn);
    });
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
          <span class="reaction-emoji">${reaction.emoji}</span>
          <span>${reaction.text}</span>
        `;
      }
    }

    gridEl.innerHTML = '';
    qData.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card' + (state[answerKey] === opt.key ? ' selected' : '');
      btn.innerHTML = `
        <span class="option-emoji">${opt.emoji}</span>
        <span class="option-title">${opt.title}</span>
        <span class="option-desc">${opt.desc}</span>
        ${opt.tag ? `<span class="option-tag">${opt.tag}</span>` : ''}
      `;
      btn.addEventListener('click', () => {
        btn.classList.add('selected');
        triggerOptionFX(btn);
        const updates = { [answerKey]: opt.key };
        if (extraUpdateFn) Object.assign(updates, extraUpdateFn(opt));
        const dest = typeof nextPage === 'function' ? nextPage(opt) : nextPage;
        goToPage(dest, updates);
      });
      gridEl.appendChild(btn);
    });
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
      btn.innerHTML = `
        <div class="lantern-glow">${l.emoji}</div>
        <div style="font-family:'Fredoka','Noto Sans Devanagari',sans-serif;font-weight:600;font-size:1.02rem;">${l.title}</div>
      `;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.lantern-card').forEach((c) => c.classList.remove('selected'));
        btn.classList.add('selected');
        triggerOptionFX(btn);

        const cur = readState();
        saveState(Object.assign({}, cur, { a5: l.key }));

        blessingBox.style.display = 'flex';
        blessingBox.innerHTML = `
          <span class="reaction-emoji">${l.emoji}</span>
          <div><strong>${l.title}:</strong> ${l.blessing}</div>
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
        blessingBox.innerHTML = `<span class="reaction-emoji">${pre.emoji}</span><div><strong>${pre.title}:</strong> ${pre.blessing}</div>`;
        nextBtn.style.display = 'inline-flex';
        nextBtn.href = buildUrl('wish-style.html', { a5: pre.key }, state);
      }
    }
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
    const a4Text = getOptionLabel('q4', cat, state.a4, lang) || '✨';
    const a7Text = getOptionLabel('q7', cat, state.a7, lang) || '2027';
    const q5 = getLocalizedGroup('q5', cat, lang);
    const lanternObj = (q5 && q5.lanterns ? q5.lanterns : []).find((l) => l.key === state.a5);
    const tone = state.a6 || 'heartfelt';

    if (lang === 'hi') {
      const hiOpeners = {
        friend: {
          funny: `नया साल 2027 मुबारक हो, ${to}! 🎉 चेतावनी: 2027 को अभी अंदाज़ा भी नहीं है कि हम कितनी मस्ती करने वाले हैं! ${a1Text} को याद करके आज भी हंसी आ जाती है।`,
          heartfelt: `नया साल 2027 मुबारक हो, ${to}! 💛 ${a1Text} के ज़रिए 2026 को इतना सुंदर बनाने के लिए धन्यवाद। आपकी ${a4Text} हर पल को रोशन कर देती है।`,
          hype: `2027 आ गया है, ${to}! 🚀 2026 में ${a1Text} के बाद, यह नया साल आपकी बड़ी जीत, तरक्की और शानदार ऊर्जा का साल होने वाला है!`,
          poetic: `जब 2027 के स्वागत में आसमान आतिशबाज़ी से सजे, तब ${to}, हमारी ${a1Text} और आपकी ${a4Text} हमेशा यूं ही चमकती रहे। ✨`
        },
        family: {
          heartfelt: `नया साल 2027 मुबारक हो, प्रिय ${to}! 🏡 ${a1Text} को याद करके मन कृतज्ञता से भर जाता है। हमारे परिवार की ${a4Text} हर वर्ष का सबसे बड़ा आशीर्वाद है।`,
          joyful: `उमंग और खुशियों से भरा 2027 मुबारक हो, ${to}! 🥳 ${a1Text} से लेकर घर की हर हंसी तक, यह नया साल दोगुनी खुशियां लेकर आए!`,
          poetic: `नया साल 2027 हमारे घर पर सुबह की सुनहरी धूप की तरह आए, ${to}—जिसमें ${a1Text} की मिठास और ${a4Text} की शक्ति हो। 🕊️`,
          proud: `नया साल 2027 की हार्दिक शुभकामनाएं, ${to}! 🌟 ${a1Text} के हर पल के लिए धन्यवाद। आपके लिए उत्तम स्वास्थ्य, गर्व और सफलताओं की कामना!`
        },
        partner: {
          romantic: `नया साल 2027 मुबारक हो, मेरे सबसे खास ${to}! 💘 ${a1Text} की हर याद ने 2026 को जादुई बना दिया, और आपकी ${a4Text} से प्यार करना सबसे सुंदर एहसास है।`,
          playful: `हैप्पी 2027, प्यारे ${to}! 😘 पूरे साल ${a1Text} और मेरी नटखट बातें झेलने के लिए शुक्रिया! 365 और दिनों की ${a4Text} के लिए तैयार हैं?`,
          poetic: `आधी रात की आतिशबाज़ी थम जाए पर हमारा साथ यूं ही दमकता रहे, ${to}। ${a1Text} से ${a4Text} तक, आप मेरी सबसे सुंदर दुआ हैं। 🌙`,
          promise: `नया साल 2027 मुबारक हो, ${to}! 💍 ${a1Text} ने साबित किया कि हम हर मौसम में एक-दूसरे के साथ बढ़ने के लिए बने हैं।`
        },
        crush: {
          subtle: `नया साल 2027 मुबारक हो, ${to}! 🌷 बस इतना कहना था कि ${a1Text} सच में 2026 के सबसे प्यारे पलों में से एक था—और आपकी ${a4Text} आपको बेहद खास बनाती है।`,
          flirty: `नया साल 2027 मुबारक हो, ${to}! 😉 एक प्यारा सच: ${a1Text} पूरे साल मेरे दिल में रहा, और आपकी ${a4Text} तो कमाल ही है!`,
          honest: `नया साल 2027 मुबारक हो, ${to}! 💓 अब कुछ छुपाना नहीं—${a1Text} हमेशा मेरा दिन बना देता था, और आपकी ${a4Text} की वजह से आप बेहद खास हैं।`,
          dreamy: `नया साल 2027 मुबारक हो, ${to}! ✨ ${a1Text} और ${a4Text} ने साधारण दिनों को भी खास बना दिया। देखते हैं 2027 हमारे लिए क्या जादू लिखता है!`
        }
      };
      const p1 = (hiOpeners[cat] && hiOpeners[cat][tone]) || hiOpeners.friend.heartfelt;
      const p2 = lanternObj
        ? `आपने <strong>${lanternObj.title}</strong> (${lanternObj.emoji}) चुना: <em>${lanternObj.blessing}</em>`
        : `ईश्वर करे 2027 का हर महीना स्वास्थ्य, सुख और सुनहरे अवसरों से भरा हो!`;
      const p3 = `और अपना 2027 का संकल्प याद रखिएगा: <strong>${a7Text}</strong>। ढेर सारे प्यार और शुभकामनाओं के साथ — <strong>${from}</strong>! 🎆`;
      return { p1, p2, p3, to, from };
    }

    if (lang === 'hinglish') {
      const hgOpeners = {
        friend: {
          funny: `Happy New Year 2027, ${to}! 🎉 Warning: 2027 ko abhi idea bhi nahi hai ki hum kitni masti karne wale hain! ${a1Text} yaad karke aaj bhi hasi aa jaati hai.`,
          heartfelt: `Happy New Year 2027, ${to}! 💛 ${a1Text} ke saath 2026 ko itna special banane ke liye thank you! Tumhari ${a4Text} har jagah roshni bhar deti hai.`,
          hype: `2027 AA GAYA HAI, ${to.toUpperCase()}! 🚀 2026 me ${a1Text} ke baad, yeh saal tumhare bade wins aur unstoppable energy ka hoga!`,
          poetic: `Jab 2027 ke aasmaan me fireworks chamkein, ${to}, tab humari ${a1Text} aur tumhari ${a4Text} humesha aise hi chamakti rahe. ✨`
        },
        family: {
          heartfelt: `Happy New Year 2027, dear ${to}! 🏡 ${a1Text} ko yaad karke dil khushi aur gratitude se bhar jaata hai. Humari family ki ${a4Text} sabse bada aashirwad hai.`,
          joyful: `Cheers to a bright & happy 2027, ${to}! 🥳 ${a1Text} se lekar ghar ki har hasi tak, yeh naya saal double khushiyan laaye!`,
          poetic: `Dua hai ki 2027 humare ghar me subah ki meethi dhoop ki tarah aaye, ${to}—jisme ${a1Text} ka sukoon aur ${a4Text} ki taqat ho. 🕊️`,
          proud: `Happy New Year 2027, ${to}! 🌟 ${a1Text} ke har pal ke liye shukriya! Aapko acchi sehat, garv aur dher saari kamyabi mile!`
        },
        partner: {
          romantic: `Happy New Year 2027, meri jaan ${to}! 💘 ${a1Text} ki har memory ne 2026 ko magical bana diya, aur tumhari ${a4Text} se pyaar karna sabse aasaan hai.`,
          playful: `Happy 2027, cutie ${to}! 😘 Poore saal ${a1Text} aur mere nakhre jhelne ke liye thanks! 365 aur dino ki ${a4Text} ke liye ready ho?`,
          poetic: `Fireworks toh kuch der me tham jayenge, ${to}, par humara pyaar aur roshan hoga. ${a1Text} se ${a4Text} tak, tum meri sabse pyari dua ho. 🌙`,
          promise: `Happy New Year 2027, ${to}! 💍 ${a1Text} ne dikha diya ki hum har mod pe saath badhne ke liye bane hain.`
        },
        crush: {
          subtle: `Happy New Year 2027, ${to}! 🌷 Bas itna kehna tha ki ${a1Text} sach me 2026 ke best moments me se tha—aur tumhari ${a4Text} bahut khaas hai.`,
          flirty: `Happy New Year 2027, ${to}! 😉 Fun fact: ${a1Text} poore saal mere dimaag me raha, aur tumhari ${a4Text} toh ekdam unfair level ki cute hai!`,
          honest: `Happy New Year 2027, ${to}! 💓 Ab koi chhupana nahi—${a1Text} humesha mera din bana deta tha, aur tumhari ${a4Text} ki wajah se tum mere favorite ho.`,
          dreamy: `Happy New Year 2027, ${to}! ✨ ${a1Text} aur ${a4Text} ne aam dino ko bhi jaadui bana diya. Dekhte hain 2027 humare liye kya likhta hai!`
        }
      };
      const p1 = (hgOpeners[cat] && hgOpeners[cat][tone]) || hgOpeners.friend.heartfelt;
      const p2 = lanternObj
        ? `Aapne <strong>${lanternObj.title}</strong> (${lanternObj.emoji}) chuna: <em>${lanternObj.blessing}</em>`
        : `Dua hai ki 2027 ka har mahina khushiyan, sehat aur pyare surprises laaye!`;
      const p3 = `Aur apna 2027 ka pact yaad rakhna: <strong>${a7Text}</strong>. Dher saare pyaar aur wishes ke saath — <strong>${from}</strong>! 🎆`;
      return { p1, p2, p3, to, from };
    }

    const trackLabel = state.track === 'heart' ? 'heartfelt warmth' : 'electric excitement';
    const openers = {
      friend: {
        funny: `Happy New Year 2027, ${to}! 🎉 Warning: 2027 has no idea what kind of chaos we’re about to bring. Looking back at ${a1Text}, nobody else matches our comedy level.`,
        heartfelt: `Happy New Year 2027, ${to}! 💛 Having you by my side through ${a1Text} made 2026 genuinely brighter. Thank you for bringing ${a4Text} into every room we share.`,
        hype: `IT’S 2027, ${to.toUpperCase()}! 🚀 After everything we conquered in 2026 (${a1Text}), this is officially your year of massive wins and unstoppable energy!`,
        poetic: `As the midnight sky bursts into gold for 2027, ${to}, here’s to ${a1Text} and the rare magic of a friendship built on ${a4Text}. ✨`
      },
      family: {
        heartfelt: `Happy New Year 2027, dear ${to}! 🏡 Thinking about ${a1Text} fills my heart with gratitude. Our family’s ${a4Text} is the greatest blessing any year could bring.`,
        joyful: `Cheers to a bright, joyful 2027, ${to}! 🥳 From ${a1Text} to every laugh we shared at home, may this new year bring double the smiles and ${trackLabel}!`,
        poetic: `May 2027 open softly like morning sunlight over our home, ${to}—carrying the peace of ${a1Text} and the quiet strength of ${a4Text}. 🕊️`,
        proud: `Happy New Year 2027, ${to}! 🌟 Thank you for every moment of ${a1Text}. Wishing you proud milestones, good health, and endless reasons to celebrate!`
      },
      partner: {
        romantic: `Happy New Year 2027, my favorite person ${to}! 💘 Every memory of ${a1Text} made 2026 feel like magic, and loving you—with ${a4Text}—is the easiest thing I’ve ever done.`,
        playful: `Happy 2027, cutie ${to}! 😘 Thanks for a whole year of ${a1Text} and putting up with me. Ready for 365 more days of ${a4Text}?`,
        poetic: `Midnight fireworks fade, ${to}, but what we have only shines brighter. From ${a1Text} to ${a4Text}, you are my favorite chapter of 2026—and my whole wish for 2027. 🌙`,
        promise: `Happy New Year 2027, ${to}! 💍 Through every season, ${a1Text} proved we’re meant to grow side by side. Here’s to protecting our ${a4Text} all year long.`
      },
      crush: {
        subtle: `Happy New Year 2027, ${to}! 🌷 Just wanted to say ${a1Text} was genuinely one of the brightest parts of 2026—and ${a4Text} makes you pretty unforgettable.`,
        flirty: `Happy New Year 2027, ${to}! 😉 Fun fact: ${a1Text} stayed rent-free in my head all year. Also, ${a4Text}? Totally unfair how effortless you make it look.`,
        honest: `Happy New Year 2027, ${to}! 💓 No hiding behind subtle hints anymore—${a1Text} always made my day, and honestly, ${a4Text} is why you’re my favorite notification.`,
        dreamy: `Happy New Year 2027, ${to}! ✨ Between ${a1Text} and ${a4Text}, you turned ordinary days into something sparkling. Let’s see what magic 2027 writes for us.`
      }
    };
    const p1 = (openers[cat] && openers[cat][tone]) || openers.friend.heartfelt;
    const p2 = lanternObj
      ? `You lit the <strong>${lanternObj.title}</strong> (${lanternObj.emoji}): <em>${lanternObj.blessing}</em>`
      : `May 2027 fill every single month with ${trackLabel}, health, and bright surprises!`;
    const p3 = `And don’t forget the 2027 pact you picked: <strong>${a7Text}</strong>. Here’s to making it happen—with love and bright wishes from <strong>${from}</strong>! 🎆`;
    return { p1, p2, p3, to, from };
  }

  function renderWish(state) {
    if (!requireCat(state)) return;
    const ui = t(state.lang);
    const cats = getLocalizedCategories(state.lang);
    const cat = cats[state.cat];
    const letter = buildPersonalizedLetter(state);

    setText('step-meta', ui.step10Meta);
    setText('wish-script', ui.wishScript);
    setText('bonus-btn', ui.bonusBtn);
    setText('replay-fx-btn', ui.replayBtn);
    setText('print-card-btn', ui.printBtn);
    setText('send-back-btn', ui.sendBackBtn);
    setText('page-footer', ui.wishFooter);

    document.getElementById('wish-subtitle').innerHTML =
      ui.wishSubtitle(cat.emoji, cat.label, letter.to);

    document.getElementById('wish-letter-body').innerHTML = `
      <p>${letter.p1}</p>
      <p>${letter.p2}</p>
      <p>${letter.p3}</p>
    `;

    const noteBox = document.getElementById('secret-note-box');
    if (state.note) {
      noteBox.style.display = 'block';
      noteBox.innerHTML = `<strong>${ui.secretNoteTitle(letter.from)}</strong><br>${escapeHtml(state.note)}`;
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

    chipsEl.innerHTML = chosenChips.map((c) => `<span class="chip">${c}</span>`).join('');

    const bonusBtn = document.getElementById('bonus-btn');
    if (bonusBtn) bonusBtn.href = buildUrl('bonus.html', {}, state);

    const sendBackBtn = document.getElementById('send-back-btn');
    if (sendBackBtn) {
      sendBackBtn.href = buildUrl('create.html', {
        lang: state.lang,
        from: state.to || '',
        to: state.from || '',
        cat: state.cat,
        note: ''
      }, { lang: state.lang, sound: state.sound || '' });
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

      // Colorful gradient background
      const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
      bg.addColorStop(0, '#161447');
      bg.addColorStop(0.5, '#6a1b5c');
      bg.addColorStop(1, '#0c6b78');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);

      // Decorative glowing circles & confetti dots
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

      // Center Story Card
      ctx.fillStyle = 'rgba(14, 12, 38, 0.84)';
      ctx.strokeStyle = '#ffbe0b';
      ctx.lineWidth = 6;
      const rx = 80;
      const ry = 220;
      const rw = 920;
      const rh = 1480;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, 54);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';

      // Header
      ctx.fillStyle = '#ffbe0b';
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText('HAPPY NEW YEAR', 540, 355);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 170px sans-serif';
      ctx.fillText('2027', 540, 530);

      if (toName) {
        ctx.fillStyle = '#00f5d4';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText(`✨ ${toName} ✨`, 540, 610);
      }

      // Highlight Sub-heading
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

      // Reward Box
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

      // Footer Callout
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
    setText('spin-wheel-btn', ui.spinBtn);
    setText('back-to-wish-btn', ui.backToWishBtn);
    setText('make-new-wish-btn', ui.makeNewWishBtn);
    setText('page-footer', ui.bonusFooter);

    const disc = document.getElementById('wheel-disc');
    const spinBtn = document.getElementById('spin-wheel-btn');
    const resultBox = document.getElementById('fortune-result');
    const backWishBtn = document.getElementById('back-to-wish-btn');
    const newWishBtn = document.getElementById('make-new-wish-btn');

    if (backWishBtn) backWishBtn.href = buildUrl('wish.html', {}, state);
    if (newWishBtn) newWishBtn.href = buildUrl('create.html', {}, { lang: state.lang, sound: state.sound || '' });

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
            } catch (_) { }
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
            navigator.clipboard.writeText(statusCaption).catch(() => { });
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

      // Classic 5 slices: keep exact original result view
      if (picked !== '__DAILYBACHAT__' && picked !== '__DAILYEARN99__') {
        resultBox.innerHTML = `
          <div style="font-size:0.88rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-1);font-weight:700;">
            ${curUi.spinResultTitle}
          </div>
          <div style="font-family:'Fredoka','Noto Sans Devanagari',sans-serif;font-size:1.5rem;margin-top:6px;">
            ${picked}
          </div>
        `;
        resultBox.classList.add('visible');
        return;
      }

      const baseUrl = window.location.href.split('?')[0].replace(/bonus\.html$/i, 'index.html');
      const userLabel = curState.to ? `${curState.to}` : 'New Year 2027 Winner';

      // Slice 7: DailyEarn99 ₹50 Bonus Amount
      if (picked === '__DAILYEARN99__') {
        const statusCaption =
          curState.lang === 'hi'
            ? `🎆 नया साल 2027 मुबारक हो! मुझे मिला DailyEarn99 ऐप / dailyearn99.in पर ₹50 का बोनस (Code: ${win.deCode})! आप भी स्पिन करें और जीतें: ${baseUrl}`
            : curState.lang === 'hinglish'
              ? `🎆 Happy New Year 2027! Mujhe mila DailyEarn99 App / dailyearn99.in par ₹50 ka Bonus Amount (Code: ${win.deCode})! Tum bhi spin karo aur jeeto: ${baseUrl}`
              : `🎆 Happy New Year 2027! I just won a ₹50 Bonus Amount on DailyEarn99 App / dailyearn99.in (Code: ${win.deCode})! Spin & try your luck here: ${baseUrl}`;

        const waStatusUrl = `https://wa.me/?text=${encodeURIComponent(statusCaption)}`;

        resultBox.innerHTML = `
          <div class="db-reward-box" style="margin-top:0;">
            <div class="db-reward-badge">${curUi.deRewardBadge}</div>
            <div class="db-reward-title">${curUi.deRewardTitle}</div>
            <div class="db-reward-sub">${curUi.deRewardSub(win.deCode)}</div>

            <div class="status-share-actions">
              <a class="btn-primary" href="https://dailyearn99.in" target="_blank" rel="noopener">${curUi.claimDeBtn}</a>
              <a class="btn-secondary" href="${waStatusUrl}" target="_blank" rel="noopener">${curUi.shareWaStatusBtn}</a>
              <button id="ig-status-share-btn" class="btn-secondary" type="button">${curUi.shareIgStatusBtn}</button>
              <button id="copy-status-btn" class="btn-secondary" type="button">${curUi.copyStatusBtn}</button>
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
            fortune: '💸 DailyEarn99 Bonus Won!',
            rewardHeader: '💸 DAILYEARN99.IN REWARD 💸',
            rewardHeadline: '₹50 BONUS',
            rewardSubline: 'ON DAILYEARN99 APP / WEBSITE',
            code: win.deCode,
            lang: curState.lang
          }
        });
        return;
      }

      // Slice 6: DailyBachat Free Subscription (2-6 months random) + WhatsApp 7558726131 + Status share
      const teamClaimMsg =
        curState.lang === 'hi'
          ? `नमस्ते DailyBachat टीम! मैंने Happy New Year 2027 लकी व्हील से ${win.months} महीने का FREE DailyBachat सब्सक्रिप्शन जीता है!\nनाम: ${userLabel}\nकूपन कोड: ${win.code}\nकृपया मेरा सब्सक्रिप्शन एक्टिवेट करें।`
          : curState.lang === 'hinglish'
            ? `Hello DailyBachat Team! Maine Happy New Year 2027 Lucky Wheel se ${win.months} Mahine ka FREE DailyBachat Subscription jeeta hai!\nName: ${userLabel}\nCoupon Code: ${win.code}\nPlease mera subscription activate kar dijiye.`
            : `Hello DailyBachat Team! I won a ${win.months}-Month FREE DailyBachat App Subscription on the Happy New Year 2027 Lucky Wheel!\nName: ${userLabel}\nCoupon Code: ${win.code}\nPlease activate my subscription.`;

      const teamWaUrl = `https://wa.me/917558726131?text=${encodeURIComponent(teamClaimMsg)}`;

      const statusCaption =
        curState.lang === 'hi'
          ? `🎆 नया साल 2027 मुबारक हो! मुझे मिला DailyBachat ऐप का ${win.months} महीने का FREE सब्सक्रिप्शन (Code: ${win.code})! आप भी स्पिन करें और जीतें: ${baseUrl}`
          : curState.lang === 'hinglish'
            ? `🎆 Happy New Year 2027! Mujhe mila DailyBachat App ka ${win.months} Mahine ka FREE Subscription (Code: ${win.code})! Tum bhi spin karo aur jeeto: ${baseUrl}`
            : `🎆 Happy New Year 2027! I just won a ${win.months}-Month FREE DailyBachat App Subscription (Code: ${win.code})! Spin & try your luck here: ${baseUrl}`;

      const waStatusUrl = `https://wa.me/?text=${encodeURIComponent(statusCaption)}`;

      resultBox.innerHTML = `
        <div class="db-reward-box" style="margin-top:0;">
          <div class="db-reward-badge">${curUi.dbRewardBadge}</div>
          <div class="db-reward-title">${curUi.dbRewardTitle(win.months)}</div>
          <div class="db-reward-sub">${curUi.dbRewardSub(win.code)}</div>

          <div class="status-share-actions">
            <a class="btn-primary" href="${teamWaUrl}" target="_blank" rel="noopener">${curUi.sendTeamWaBtn}</a>
            <a class="btn-secondary" href="${waStatusUrl}" target="_blank" rel="noopener">${curUi.shareWaStatusBtn}</a>
            <button id="ig-status-share-btn" class="btn-secondary" type="button">${curUi.shareIgStatusBtn}</button>
            <button id="copy-status-btn" class="btn-secondary" type="button">${curUi.copyStatusBtn}</button>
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
          fortune: '🎁 DailyBachat Free Subscription!',
          rewardHeader: '🎁 DAILYBACHAT APP REWARD 🎁',
          rewardHeadline: `${win.months} MONTHS FREE`,
          rewardSubline: 'SUBSCRIPTION UNLOCKED!',
          code: win.code,
          lang: curState.lang
        }
      });
    };

    if (window.__nyBonusWin) {
      renderWinCard();
    }

    spinBtn.onclick = () => {
      if (spinning) return;
      spinning = true;
      resultBox.classList.remove('visible');

      const extraSpins = 1440 + Math.floor(Math.random() * 360);
      window.__nyWheelDeg += extraSpins;
      disc.style.transform = `rotate(${window.__nyWheelDeg}deg)`;

      if (window.SoundEngine && window.SoundEngine.enabled) {
        window.SoundEngine.playChime();
      }

      setTimeout(() => {
        const curState = readState();
        const curPrizes = getLocalizedWheelPrizes(cat, curState.lang);
        const normalized = ((window.__nyWheelDeg % 360) + 360) % 360;
        const degPerSlice = 360 / curPrizes.length;
        const slice = Math.floor(((360 - normalized) % 360) / degPerSlice) % curPrizes.length;
        const monthChoices = [2, 3, 4, 5, 6];
        const months = monthChoices[Math.floor(Math.random() * monthChoices.length)];
        const randTag = Math.random().toString(36).substring(2, 6).toUpperCase();
        const deTag = Math.random().toString(36).substring(2, 6).toUpperCase();
        window.__nyBonusWin = {
          slice,
          months,
          code: `DB2027-${months}M-${randTag}`,
          deCode: `DE99-50-${deTag}`
        };

        renderWinCard();
        if (window.FX) window.FX.confettiShower(48);
        if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playFanfare();
        spinning = false;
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

      // Update URL cleanly without reload so user never loses progress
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
    renderCurrentPage();

    document.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, textarea')) return;
      if (window.FX) window.FX.burstAt(e.clientX, e.clientY, 16);
      if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playPop();
    });
  });
})();
