/* =========================================================
   Happy New Year 2027 — Analytics, Click & 3-Spin Tracker
   Connects to DailyBachat Backend (/api/v1/ny2027)
   ========================================================= */

(function () {
  const MAX_SPINS = 3;

  function resolveApiBase() {
    if (window.NY2027_API_BASE) return window.NY2027_API_BASE.replace(/\/+$/, '');
    const meta = document.querySelector('meta[name="ny2027-api-base"]');
    if (meta && meta.content) return meta.content.trim().replace(/\/+$/, '');
    try {
      const custom = localStorage.getItem('ny2027_api_base');
      if (custom) return custom.trim().replace(/\/+$/, '');
    } catch (_) {}

    const host = window.location.hostname;
    if (host === 'dailybachatapi.serwex.in') {
      return window.location.origin + '/api/v1/ny2027';
    }
    if ((host === 'localhost' || host === '127.0.0.1') && window.location.port === '8000') {
      return window.location.origin + '/api/v1/ny2027';
    }
    return 'https://dailybachatapi.serwex.in/api/v1/ny2027';
  }

  const API_BASE = resolveApiBase();

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : '';
  }

  function setCookie(name, value) {
    try {
      document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=31536000; SameSite=Lax`;
    } catch (_) {}
  }

  function getVisitorId() {
    let vid = '';
    try {
      vid = localStorage.getItem('ny2027_visitor_id') || '';
    } catch (_) {}
    if (!vid) {
      vid = getCookie('ny2027_vid');
    }
    if (!vid) {
      const rand =
        window.crypto && typeof window.crypto.randomUUID === 'function'
          ? window.crypto.randomUUID()
          : 'ny27_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
      vid = rand;
    }
    try {
      localStorage.setItem('ny2027_visitor_id', vid);
    } catch (_) {}
    setCookie('ny2027_vid', vid);
    return vid;
  }

  function detectClientInfo() {
    const ua = navigator.userAgent || '';
    let device = 'Desktop';
    if (/tablet|ipad/i.test(ua)) device = 'Tablet';
    else if (/mobile|android|iphone|ipod/i.test(ua)) device = 'Mobile';

    let browser = 'Unknown';
    if (/edg/i.test(ua)) browser = 'Edge';
    else if (/chrome|crios/i.test(ua)) browser = 'Chrome';
    else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) browser = 'Safari';
    else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';

    let os = 'Unknown';
    if (/windows/i.test(ua)) os = 'Windows';
    else if (/android/i.test(ua)) os = 'Android';
    else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
    else if (/mac os/i.test(ua)) os = 'macOS';
    else if (/linux/i.test(ua)) os = 'Linux';

    return { device, browser, os };
  }

  function sendPost(endpoint, body, useBeacon = false) {
    const url = `${API_BASE}${endpoint}`;
    const json = JSON.stringify(body);

    if (useBeacon && navigator.sendBeacon) {
      try {
        const blob = new Blob([json], { type: 'application/json' });
        if (navigator.sendBeacon(url, blob)) return Promise.resolve(null);
      } catch (_) {}
    }

    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: json,
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : res.json().then((e) => Promise.reject(e))))
      .catch(() => null);
  }

  function getLocalSpinState() {
    try {
      const parsed = JSON.parse(localStorage.getItem('ny2027_spin_state') || '{}');
      const rewards = Array.isArray(parsed.rewards) ? parsed.rewards : [];
      return {
        spins_used: Math.min(MAX_SPINS, Number(parsed.spins_used || rewards.length || 0)),
        max_spins: MAX_SPINS,
        spins_remaining: Math.max(0, MAX_SPINS - Number(parsed.spins_used || rewards.length || 0)),
        can_spin: Number(parsed.spins_used || rewards.length || 0) < MAX_SPINS,
        rewards,
      };
    } catch (_) {
      return { spins_used: 0, max_spins: MAX_SPINS, spins_remaining: MAX_SPINS, can_spin: true, rewards: [] };
    }
  }

  function saveLocalSpinState(state) {
    try {
      localStorage.setItem('ny2027_spin_state', JSON.stringify(state));
    } catch (_) {}
  }

  function trackOpen(state) {
    const page = document.body.getAttribute('data-page') || 'index';
    const info = detectClientInfo();
    const visitorId = getVisitorId();

    try {
      if (sessionStorage.getItem('ny2027_open_tracked')) {
        return;
      }
      sessionStorage.setItem('ny2027_open_tracked', '1');
    } catch (_) {}

    sendPost('/track/open', {
      visitor_id: visitorId,
      lang: state.lang || 'en',
      category: state.cat || null,
      sender_name: state.from || null,
      receiver_name: state.to || null,
      attachment_type: state.att || null,
      page,
      device: info.device,
      browser: info.browser,
      os: info.os,
      referrer: document.referrer || null,
    });
  }

  function trackStart(state, firstAnswer = null) {
    const page = document.body.getAttribute('data-page') || 'vibe';
    const info = detectClientInfo();
    const visitorId = getVisitorId();

    try {
      if (sessionStorage.getItem('ny2027_start_tracked')) {
        return;
      }
      sessionStorage.setItem('ny2027_start_tracked', '1');
    } catch (_) {}

    sendPost(
      '/track/start',
      {
        visitor_id: visitorId,
        lang: state.lang || 'en',
        category: state.cat || null,
        sender_name: state.from || null,
        receiver_name: state.to || null,
        attachment_type: state.att || null,
        page,
        device: info.device,
        browser: info.browser,
        os: info.os,
        first_answer: firstAnswer,
      },
      true
    );
  }

  function trackComplete(state) {
    const page = document.body.getAttribute('data-page') || 'wish';
    const info = detectClientInfo();
    const visitorId = getVisitorId();

    try {
      if (sessionStorage.getItem('ny2027_complete_tracked')) {
        return;
      }
      sessionStorage.setItem('ny2027_complete_tracked', '1');
    } catch (_) {}

    sendPost('/track/complete', {
      visitor_id: visitorId,
      lang: state.lang || 'en',
      category: state.cat || null,
      sender_name: state.from || null,
      receiver_name: state.to || null,
      attachment_type: state.att || null,
      page,
      device: info.device,
      browser: info.browser,
      os: info.os,
      answers: {
        a1: state.a1 || null,
        a2: state.a2 || null,
        track: state.track || null,
        a3: state.a3 || null,
        a4: state.a4 || null,
        a5: state.a5 || null,
        a6: state.a6 || null,
        a7: state.a7 || null,
        ca: state.ca || null,
      },
    });
  }

  function trackClick({
    event_type = 'click',
    element_id = null,
    element_tag = null,
    element_text = null,
    target_url = null,
    category = null,
    lang = null,
    metadata = null,
    useBeacon = true,
  } = {}) {
    const page = document.body.getAttribute('data-page') || 'unknown';
    sendPost(
      '/track/click',
      {
        visitor_id: getVisitorId(),
        event_type,
        page,
        element_id,
        element_tag,
        element_text,
        target_url,
        category,
        lang,
        metadata,
      },
      useBeacon
    );
  }

  async function fetchSpinStatus() {
    const visitorId = getVisitorId();
    const local = getLocalSpinState();
    try {
      const res = await fetch(`${API_BASE}/spin/status?visitor_id=${encodeURIComponent(visitorId)}`);
      if (!res.ok) return local;
      const data = await res.json();
      const merged = {
        spins_used: Math.max(local.spins_used, data.spins_used || 0),
        max_spins: data.max_spins || MAX_SPINS,
        spins_remaining: Math.min(local.spins_remaining, data.spins_remaining ?? MAX_SPINS),
        can_spin: (data.spins_used || 0) < MAX_SPINS && local.spins_used < MAX_SPINS,
        rewards: Array.isArray(data.rewards) && data.rewards.length ? data.rewards : local.rewards,
      };
      saveLocalSpinState(merged);
      return merged;
    } catch (_) {
      return local;
    }
  }

  async function requestSpin(category, lang) {
    const visitorId = getVisitorId();
    const local = getLocalSpinState();
    if (local.spins_used >= MAX_SPINS) {
      return { ok: false, limitReached: true, status: local };
    }

    try {
      const res = await fetch(`${API_BASE}/spin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitor_id: visitorId, category: category || 'friend', lang: lang || 'en' }),
      });

      const data = await res.json();
      if (!res.ok) {
        const detail = data && data.detail ? data.detail : {};
        const status = {
          spins_used: detail.spins_used || MAX_SPINS,
          max_spins: detail.max_spins || MAX_SPINS,
          spins_remaining: 0,
          can_spin: false,
          rewards: Array.isArray(detail.rewards) ? detail.rewards : local.rewards,
        };
        saveLocalSpinState(status);
        return { ok: false, limitReached: true, status };
      }

      const status = {
        spins_used: data.spins_used,
        max_spins: data.max_spins || MAX_SPINS,
        spins_remaining: data.spins_remaining,
        can_spin: data.can_spin,
        rewards: data.rewards || local.rewards,
      };
      saveLocalSpinState(status);
      return { ok: true, spin: data.spin, status };
    } catch (_) {
      // Offline fallback while still enforcing the 3-spin limit locally
      const nextCount = local.spins_used + 1;
      const slice = Math.floor(Math.random() * 7);
      const monthsChoices = [2, 3, 4, 5, 6];
      const months = monthsChoices[Math.floor(Math.random() * monthsChoices.length)];
      const tag = Math.random().toString(36).substring(2, 6).toUpperCase();
      let rewardType = 'classic';
      let rewardLabel = 'Lucky 2027 Blessing';
      let rewardCode = null;
      if (slice === 5) {
        rewardType = 'dailybachat';
        rewardCode = `DB2027-${months}M-${tag}`;
        rewardLabel = `DailyBachat App — ${months} Months FREE Subscription`;
      } else if (slice === 6) {
        rewardType = 'dailyearn99';
        rewardCode = `DE99-50-${tag}`;
        rewardLabel = 'DailyEarn99 App / dailyearn99.in — ₹50 Bonus Amount';
      }
      const spin = {
        spin_number: nextCount,
        category: category || 'friend',
        lang: lang || 'en',
        slice_index: slice,
        reward_type: rewardType,
        reward_label: rewardLabel,
        reward_code: rewardCode,
        reward_months: slice === 5 ? months : null,
      };
      const status = {
        spins_used: nextCount,
        max_spins: MAX_SPINS,
        spins_remaining: Math.max(0, MAX_SPINS - nextCount),
        can_spin: nextCount < MAX_SPINS,
        rewards: [...local.rewards, spin],
      };
      saveLocalSpinState(status);
      return { ok: true, spin, status, offline: true };
    }
  }

  function installGlobalClickTracker(getStateFn) {
    if (window.__ny2027ClickBound) return;
    window.__ny2027ClickBound = true;

    document.addEventListener(
      'click',
      (e) => {
        const state = typeof getStateFn === 'function' ? getStateFn() : {};
        const interactive = e.target.closest('button, a, input, select, textarea, [data-track]');
        if (!interactive) {
          trackClick({
            event_type: 'sparkle_click',
            element_tag: e.target.tagName ? e.target.tagName.toLowerCase() : 'document',
            category: state.cat || null,
            lang: state.lang || null,
            metadata: { x: Math.round(e.clientX), y: Math.round(e.clientY) },
          });
          return;
        }

        let eventType = interactive.getAttribute('data-track') || 'click';
        if (interactive.classList.contains('option-card')) eventType = 'option_click';
        else if (interactive.classList.contains('lantern-card')) eventType = 'lantern_click';
        else if (interactive.classList.contains('lang-btn') || interactive.classList.contains('lang-chip-btn')) {
          eventType = 'lang_click';
        } else if (interactive.id === 'sound-toggle') eventType = 'sound_toggle';
        else if (interactive.tagName === 'A') eventType = 'link_click';
        else if (interactive.tagName === 'BUTTON') eventType = 'button_click';

        const cleanText = (interactive.innerText || interactive.textContent || interactive.value || '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 120);

        trackClick({
          event_type: eventType,
          element_id: interactive.id || null,
          element_tag: interactive.tagName ? interactive.tagName.toLowerCase() : null,
          element_text: cleanText || null,
          target_url: interactive.getAttribute('href') || null,
          category: state.cat || null,
          lang: state.lang || null,
        });
      },
      true
    );
  }

  window.NY2027Tracker = {
    MAX_SPINS,
    API_BASE,
    getVisitorId,
    trackOpen,
    trackStart,
    trackComplete,
    trackClick,
    fetchSpinStatus,
    requestSpin,
    installGlobalClickTracker,
  };
})();
