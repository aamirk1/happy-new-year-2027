/* =========================================================
   Happy New Year 2027 — Multi-Page Navigation & State App
   Preserves state across all separate .html pages via URL params
   ========================================================= */

(function () {
  const DATA = window.NY2027_DATA;
  const STATE_KEYS = [
    'cat', 'from', 'to', 'note',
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

    // Fallback to localStorage only if query param missing
    try {
      const saved = JSON.parse(localStorage.getItem('ny2027_state') || '{}');
      STATE_KEYS.forEach((key) => {
        if (!state[key] && saved[key] && !hasQuery) {
          state[key] = saved[key];
        } else if (!state[key] && key === 'sound' && saved.sound) {
          state.sound = saved.sound;
        }
      });
    } catch (_) {}

    if (!state.cat || !DATA.categories[state.cat]) {
      state.cat = state.cat && DATA.categories[state.cat] ? state.cat : '';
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

  function goToPage(page, updates = {}, delayMs = 340) {
    const current = readState();
    const merged = Object.assign({}, current, updates);
    saveState(merged);
    const target = buildUrl(page, updates, current);
    setTimeout(() => {
      window.location.href = target;
    }, delayMs);
  }

  function applyTheme(state) {
    const cat = DATA.categories[state.cat];
    if (cat) {
      document.body.setAttribute('data-theme', cat.theme);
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
  }

  function initTopBar(state) {
    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn && window.SoundEngine) {
      const updateBtn = (isOn) => {
        soundBtn.innerHTML = isOn ? '🎵 Music: ON' : '🔇 Music: OFF';
        soundBtn.classList.toggle('active', isOn);
      };

      const initialOn = state.sound === 'on';
      updateBtn(initialOn);

      if (initialOn) {
        const unlock = () => {
          window.SoundEngine.setEnabled(true);
          document.removeEventListener('pointerdown', unlock);
        };
        document.addEventListener('pointerdown', unlock, { once: true });
      }

      soundBtn.addEventListener('click', () => {
        const nextOn = !window.SoundEngine.enabled;
        window.SoundEngine.setEnabled(nextOn);
        const s = readState();
        s.sound = nextOn ? 'on' : 'off';
        saveState(s);
        updateBtn(nextOn);
        if (nextOn) window.SoundEngine.playChime();
      });
    }

    const homeLink = document.getElementById('home-link');
    if (homeLink) {
      homeLink.href = 'index.html' + (state.sound ? `?sound=${state.sound}` : '');
    }

    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const sound = readState().sound || 'off';
        saveState({ sound });
        window.location.href = `category.html?sound=${sound}`;
      });
    }

    const createNavBtn = document.getElementById('create-nav-btn');
    if (createNavBtn) {
      createNavBtn.href = buildUrl('create.html', {}, { sound: state.sound || '' });
    }
  }

  function triggerOptionFX(cardEl) {
    if (window.FX && cardEl) {
      const rect = cardEl.getBoundingClientRect();
      window.FX.burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 46);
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

  function getOptionLabel(group, cat, key) {
    if (!group || !group[cat]) return '';
    const list = group[cat].options || group[cat].lanterns || [];
    const found = list.find((o) => o.key === key);
    return found ? `${found.emoji} ${found.title}` : '';
  }

  /* ----------------- Page Renderers ----------------- */

  function renderIndex(state) {
    const banner = document.getElementById('shared-banner');
    const startBtn = document.getElementById('start-journey-btn');
    const createBtn = document.getElementById('open-creator-btn');

    if (state.to || state.from || state.cat) {
      const catInfo = DATA.categories[state.cat];
      const toName = state.to ? escapeHtml(state.to) : 'You';
      const fromName = state.from ? escapeHtml(state.from) : 'Someone special';
      const catBadge = catInfo ? `${catInfo.emoji} ${catInfo.label}` : 'Special 2027 Wish';
      banner.style.display = 'block';
      banner.innerHTML = `
        <div style="font-size:1.15rem;margin-bottom:6px;">
          🎁 Hey <strong>${toName}</strong>! <strong>${fromName}</strong> sent you a custom <strong>Happy New Year 2027</strong> surprise!
        </div>
        <div style="font-size:0.92rem;opacity:0.9;">
          Category: <strong>${catBadge}</strong> — Answer the interactive pages ahead to unlock your personal wish!
        </div>
      `;
      if (catInfo) {
        startBtn.href = buildUrl('vibe.html', {}, state);
        startBtn.innerHTML = `✨ Open My ${catInfo.shortLabel} Journey →`;
      } else {
        startBtn.href = buildUrl('category.html', {}, state);
      }
    } else {
      startBtn.href = buildUrl('category.html', {}, state);
    }

    if (createBtn) {
      createBtn.href = buildUrl('create.html', {}, state);
    }

    if (window.FX) {
      setTimeout(() => window.FX.launchRandomFirework(), 450);
    }
  }

  function renderCreate(state) {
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

    if (state.from) fromInput.value = state.from;
    if (state.to) toInput.value = state.to;
    if (state.cat) catSelect.value = state.cat;
    if (state.note) noteInput.value = state.note;

    catSelect.addEventListener('change', () => {
      document.body.setAttribute('data-theme', catSelect.value || '');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const newState = {
        from: fromInput.value.trim() || 'Your Secret Well-Wisher',
        to: toInput.value.trim() || 'Awesome Human',
        cat: catSelect.value || 'friend',
        note: noteInput.value.trim(),
        sound: readState().sound || 'on'
      };
      saveState(newState);

      const base = window.location.href.split('?')[0].replace(/create\.html$/i, 'index.html');
      const params = new URLSearchParams();
      params.set('from', newState.from);
      params.set('to', newState.to);
      params.set('cat', newState.cat);
      if (newState.note) params.set('note', newState.note);
      const fullUrl = `${base}?${params.toString()}`;

      urlDisplay.textContent = fullUrl;
      outBox.classList.add('visible');
      previewBtn.href = `vibe.html?${params.toString()}&sound=${newState.sound}`;

      const shareMsg = `🎆 Happy New Year 2027, ${newState.to}! I made an interactive multi-page New Year surprise for you—answer the questions to unlock your personal wish: ${fullUrl}`;
      whatsappBtn.href = `https://wa.me/?text=${encodeURIComponent(shareMsg)}`;

      if (window.FX) window.FX.confettiShower(55);
      if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playFanfare();
    });

    copyBtn.addEventListener('click', () => {
      const text = urlDisplay.textContent;
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          copyBtn.textContent = '✅ Link Copied!';
          setTimeout(() => (copyBtn.textContent = '📋 Copy Shareable Link'), 2200);
        }).catch(() => {
          prompt('Copy your shareable link:', text);
        });
      } else {
        prompt('Copy your shareable link:', text);
      }
    });
  }

  function renderCategory(state) {
    const grid = document.getElementById('category-grid');
    grid.innerHTML = '';
    Object.values(DATA.categories).forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card' + (state.cat === cat.id ? ' selected' : '');
      btn.innerHTML = `
        <span class="option-emoji">${cat.emoji}</span>
        <span class="option-title">${cat.label}</span>
        <span class="option-desc">${cat.tagline}</span>
        <span class="option-tag">Enter ${cat.shortLabel}</span>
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
    dataGroup,
    answerKey,
    nextPage,
    reactionGroup = null,
    prevAnswerKey = null,
    extraUpdateFn = null
  }) {
    if (!requireCat(state)) return;
    const cat = state.cat;
    const qData = dataGroup[cat];

    const titleEl = document.getElementById('q-title');
    const subEl = document.getElementById('q-subtitle');
    const gridEl = document.getElementById('options-grid');
    const reactionBox = document.getElementById('reaction-banner');

    if (titleEl) titleEl.textContent = qData.title;
    if (subEl) subEl.textContent = qData.subtitle;

    if (reactionBox && reactionGroup && prevAnswerKey) {
      const prevVal = state[prevAnswerKey];
      const reactions = reactionGroup[cat] && reactionGroup[cat].reactions;
      const reaction = reactions && reactions[prevVal];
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
    const cat = state.cat;
    const qData = DATA.q5[cat];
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
        <div style="font-family:'Fredoka',sans-serif;font-weight:600;font-size:1.05rem;">${l.title}</div>
      `;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.lantern-card').forEach((c) => c.classList.remove('selected'));
        btn.classList.add('selected');
        triggerOptionFX(btn);

        const updated = Object.assign({}, state, { a5: l.key });
        saveState(updated);

        blessingBox.style.display = 'flex';
        blessingBox.innerHTML = `
          <span class="reaction-emoji">${l.emoji}</span>
          <div>
            <strong>${l.title}:</strong> ${l.blessing}
          </div>
        `;
        nextBtn.style.display = 'inline-flex';
        nextBtn.href = buildUrl('wish-style.html', { a5: l.key }, state);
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
    const cat = state.cat;
    document.getElementById('q-title').textContent = DATA.q8[cat];

    const tapBtn = document.getElementById('spark-tap-btn');
    const tapCountLabel = document.getElementById('spark-tap-label');
    const statusText = document.getElementById('spark-status');
    let taps = 0;

    tapBtn.addEventListener('click', () => {
      taps += 1;
      triggerOptionFX(tapBtn);
      if (taps === 1) {
        tapCountLabel.textContent = '3… 2… Keep tapping!';
        statusText.textContent = '✨ Spark 1 lit! Tap 2 more times!';
      } else if (taps === 2) {
        tapCountLabel.textContent = '1… ALMOST THERE!';
        statusText.textContent = '🔥 Spark 2 lit! One last tap for 2027 fireworks!';
      } else {
        tapCountLabel.textContent = '🎆 2027 UNLOCKED!';
        statusText.textContent = '🎉 Launching your personalized Happy New Year 2027 wish…';
        if (window.FX) window.FX.confettiShower(75);
        if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playFanfare();
        goToPage('wish.html', {}, 650);
      }
    });
  }

  function buildPersonalizedLetter(state) {
    const cat = state.cat || 'friend';
    const to = escapeHtml(state.to || 'You');
    const from = escapeHtml(state.from || 'Someone Who Cares');
    const trackLabel = state.track === 'heart' ? 'heartfelt warmth' : 'electric excitement';

    const a1Text = getOptionLabel(DATA.q1, cat, state.a1) || 'unforgettable 2026 memories';
    const a4Text = getOptionLabel(DATA.q4, cat, state.a4) || 'your special magic';
    const a7Text = getOptionLabel(DATA.q7, cat, state.a7) || 'making 2027 extraordinary';
    const lanternObj = (DATA.q5[cat]?.lanterns || []).find((l) => l.key === state.a5);

    const tone = state.a6 || 'heartfelt';

    const openers = {
      friend: {
        funny: `Happy New Year 2027, ${to}! 🎉 Warning: 2027 has no idea what kind of chaos we’re about to bring. Looking back at ${a1Text}, I’m still convinced nobody else matches our comedy level.`,
        heartfelt: `Happy New Year 2027, ${to}! 💛 Having you by my side through ${a1Text} made 2026 genuinely brighter. Thank you for bringing ${a4Text} into every room we share.`,
        hype: `IT’S 2027, ${to.toUpperCase()}! 🚀 After everything we conquered in 2026 (${a1Text}), this is officially your year of massive wins, bold moves, and unstoppable energy!`,
        poetic: `As the midnight sky bursts into gold for 2027, ${to}, here’s to ${a1Text} and the rare magic of a friendship built on ${a4Text}. ✨`
      },
      family: {
        heartfelt: `Happy New Year 2027, dear ${to}! 🏡 Thinking about ${a1Text} fills my heart with so much gratitude. Our family’s ${a4Text} is the greatest blessing any year could bring.`,
        joyful: `Cheers to a bright, joyful 2027, ${to}! 🥳 From ${a1Text} to every laugh we shared at home, may this new year bring double the smiles and ${trackLabel}!`,
        poetic: `May 2027 open softly like morning sunlight over our home, ${to}—carrying the peace of ${a1Text} and the quiet strength of ${a4Text}. 🕊️`,
        proud: `Happy New Year 2027, ${to}! 🌟 Thank you for every moment of ${a1Text}. Wishing you proud milestones, good health, and endless reasons to celebrate!`
      },
      partner: {
        romantic: `Happy New Year 2027, my favorite person ${to}! 💘 Every memory of ${a1Text} made 2026 feel like magic, and loving you—with ${a4Text}—is the easiest thing I’ve ever done.`,
        playful: `Happy 2027, cutie ${to}! 😘 Thanks for a whole year of ${a1Text} and putting up with me. Ready for 365 more days of ${a4Text} and stealing all your hoodies?`,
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
    const cat = DATA.categories[state.cat];
    const letter = buildPersonalizedLetter(state);

    document.getElementById('wish-subtitle').innerHTML =
      `${cat.emoji} Personalized ${cat.label} Edition • For <strong>${letter.to}</strong>`;

    document.getElementById('wish-letter-body').innerHTML = `
      <p>${letter.p1}</p>
      <p>${letter.p2}</p>
      <p>${letter.p3}</p>
    `;

    const noteBox = document.getElementById('secret-note-box');
    if (state.note) {
      noteBox.style.display = 'block';
      noteBox.innerHTML = `<strong>💌 Personal Note from ${letter.from}:</strong><br>${escapeHtml(state.note)}`;
    }

    const chipsEl = document.getElementById('summary-chips');
    const chosenChips = [
      getOptionLabel(DATA.q1, state.cat, state.a1),
      getOptionLabel(DATA.q2, state.cat, state.a2),
      getOptionLabel(DATA.q4, state.cat, state.a4),
      getOptionLabel(DATA.q7, state.cat, state.a7)
    ].filter(Boolean);

    chipsEl.innerHTML = chosenChips.map((c) => `<span class="chip">${c}</span>`).join('');

    const bonusBtn = document.getElementById('bonus-btn');
    if (bonusBtn) bonusBtn.href = buildUrl('bonus.html', {}, state);

    const sendBackBtn = document.getElementById('send-back-btn');
    if (sendBackBtn) {
      sendBackBtn.href = buildUrl('create.html', {
        from: state.to || '',
        to: state.from || '',
        cat: state.cat,
        note: ''
      }, { sound: state.sound || '' });
    }

    const replayBtn = document.getElementById('replay-fx-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        if (window.FX) {
          window.FX.confettiShower(80);
          window.FX.launchRandomFirework();
          setTimeout(() => window.FX.launchRandomFirework(), 250);
        }
        if (window.SoundEngine && window.SoundEngine.enabled) {
          window.SoundEngine.playFanfare();
        }
      });
    }

    const printBtn = document.getElementById('print-card-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    if (window.FX) window.FX.startCelebration();
    if (window.SoundEngine && window.SoundEngine.enabled) {
      setTimeout(() => window.SoundEngine.playFanfare(), 250);
    }
  }

  function renderBonus(state) {
    const cat = state.cat && DATA.categories[state.cat] ? state.cat : 'friend';
    const prizes = DATA.wheelPrizes[cat];
    const disc = document.getElementById('wheel-disc');
    const spinBtn = document.getElementById('spin-wheel-btn');
    const resultBox = document.getElementById('fortune-result');
    const backWishBtn = document.getElementById('back-to-wish-btn');
    const newWishBtn = document.getElementById('make-new-wish-btn');

    if (backWishBtn) backWishBtn.href = buildUrl('wish.html', {}, state);
    if (newWishBtn) newWishBtn.href = buildUrl('create.html', {}, { sound: state.sound || '' });

    let totalDeg = 0;
    let spinning = false;

    spinBtn.addEventListener('click', () => {
      if (spinning) return;
      spinning = true;
      resultBox.classList.remove('visible');

      const extraSpins = 1440 + Math.floor(Math.random() * 360);
      totalDeg += extraSpins;
      disc.style.transform = `rotate(${totalDeg}deg)`;

      if (window.SoundEngine && window.SoundEngine.enabled) {
        window.SoundEngine.playChime();
      }

      setTimeout(() => {
        const normalized = ((totalDeg % 360) + 360) % 360;
        const slice = Math.floor(((360 - normalized) % 360) / 60) % prizes.length;
        const picked = prizes[slice];
        resultBox.innerHTML = `
          <div style="font-size:0.9rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-1);font-weight:700;">
            Your 2027 Lucky Spin Result
          </div>
          <div style="font-family:'Fredoka',sans-serif;font-size:1.55rem;margin-top:6px;">
            ${picked}
          </div>
        `;
        resultBox.classList.add('visible');
        if (window.FX) window.FX.confettiShower(65);
        if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playFanfare();
        spinning = false;
      }, 3450);
    });

    if (window.FX) window.FX.startCelebration();
  }

  /* ----------------- Bootstrap ----------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const state = readState();
    applyTheme(state);
    initTopBar(state);

    // Click anywhere gently pops sparkles
    document.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, textarea')) return;
      if (window.FX) window.FX.burstAt(e.clientX, e.clientY, 18);
      if (window.SoundEngine && window.SoundEngine.enabled) window.SoundEngine.playPop();
    });

    const page = document.body.getAttribute('data-page');
    switch (page) {
      case 'index':
        renderIndex(state);
        break;
      case 'create':
        renderCreate(state);
        break;
      case 'category':
        renderCategory(state);
        break;
      case 'vibe':
        renderQuestionPage({ state, dataGroup: DATA.q1, answerKey: 'a1', nextPage: 'feeling.html' });
        break;
      case 'feeling':
        renderQuestionPage({
          state,
          dataGroup: DATA.q2,
          answerKey: 'a2',
          reactionGroup: DATA.q2,
          prevAnswerKey: 'a1',
          nextPage: (opt) => opt.nextPage,
          extraUpdateFn: (opt) => ({ track: opt.track })
        });
        break;
      case 'spark-path':
        renderQuestionPage({ state, dataGroup: DATA.q3Spark, answerKey: 'a3', nextPage: 'compliment.html' });
        break;
      case 'heart-path':
        renderQuestionPage({ state, dataGroup: DATA.q3Heart, answerKey: 'a3', nextPage: 'compliment.html' });
        break;
      case 'compliment':
        renderQuestionPage({ state, dataGroup: DATA.q4, answerKey: 'a4', nextPage: 'memory-jar.html' });
        break;
      case 'memory-jar':
        renderMemoryJar(state);
        break;
      case 'wish-style':
        renderQuestionPage({ state, dataGroup: DATA.q6, answerKey: 'a6', nextPage: 'resolution.html' });
        break;
      case 'resolution':
        renderQuestionPage({ state, dataGroup: DATA.q7, answerKey: 'a7', nextPage: 'countdown.html' });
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

    // Wire generic Back button if present
    const backBtn = document.getElementById('prev-step-btn');
    if (backBtn) {
      let fallback = backBtn.getAttribute('data-fallback');
      if (page === 'compliment') {
        fallback = state.track === 'heart' ? 'heart-path.html' : 'spark-path.html';
      }
      if (fallback) {
        backBtn.href = buildUrl(fallback, {}, state);
      }
      backBtn.addEventListener('click', (e) => {
        if (window.history.length > 1) {
          e.preventDefault();
          window.history.back();
        }
      });
    }
  });
})();
