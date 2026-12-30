/* =========================================================
   Happy New Year 2027 — Fireworks & Full-Volume Party Audio
   Upbeat synthesized EDM / Party beat + SFX, 100% offline
   ========================================================= */

(function () {
  const COLORS = [
    '#ffbe0b', '#ff4d8d', '#00f5d4', '#80ed99',
    '#fb5607', '#c77dff', '#ffffff', '#ff85a1'
  ];
  const MAX_PARTICLES = 130;

  /* ----------------- Canvas Fireworks & Confetti ----------------- */
  class FireworksEngine {
    constructor() {
      this.canvas = document.getElementById('fx-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d', { alpha: true });
      this.particles = [];
      this.ambient = [];
      this.celebrating = false;
      this.lastRocket = 0;
      this.isScrolling = false;
      this.scrollTimer = null;

      this.resize();
      window.addEventListener('resize', () => {
        this.resize();
        this.initAmbient();
      }, { passive: true });

      window.addEventListener('scroll', () => {
        this.isScrolling = true;
        clearTimeout(this.scrollTimer);
        this.scrollTimer = setTimeout(() => {
          this.isScrolling = false;
        }, 120);
      }, { passive: true });

      this.initAmbient();
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    resize() {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }

    initAmbient() {
      if (!this.canvas) return;
      this.ambient = [];
      const count = Math.min(30, Math.max(14, Math.floor(window.innerWidth / 40)));
      for (let i = 0; i < count; i++) {
        this.ambient.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          r: Math.random() * 2.1 + 0.8,
          vy: -(Math.random() * 0.28 + 0.1),
          vx: (Math.random() - 0.5) * 0.18,
          alpha: Math.random() * 0.45 + 0.22,
          color: COLORS[i % COLORS.length]
        });
      }
    }

    burstAt(x, y, count = 34) {
      if (!this.canvas) return;
      const room = Math.max(0, MAX_PARTICLES - this.particles.length);
      const actual = Math.min(count, room || 18);
      for (let i = 0; i < actual; i++) {
        const angle = (Math.PI * 2 * i) / actual + (Math.random() - 0.5) * 0.35;
        const speed = Math.random() * 5.2 + 1.8;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.1,
          gravity: 0.085,
          friction: 0.98,
          alpha: 1,
          decay: Math.random() * 0.016 + 0.014,
          size: Math.random() * 4.2 + 2.2,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isConfetti: Math.random() > 0.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2
        });
      }
    }

    confettiShower(count = 48) {
      if (!this.canvas) return;
      const room = Math.max(0, MAX_PARTICLES - this.particles.length);
      const actual = Math.min(count, room || 20);
      for (let i = 0; i < actual; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: -15 - Math.random() * 60,
          vx: (Math.random() - 0.5) * 3.2,
          vy: Math.random() * 3 + 2,
          gravity: 0.045,
          friction: 0.992,
          alpha: 1,
          decay: 0.008,
          size: Math.random() * 5.5 + 3.5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isConfetti: true,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.16
        });
      }
    }

    launchRandomFirework() {
      if (!this.canvas) return;
      const x = this.canvas.width * (0.16 + Math.random() * 0.68);
      const y = this.canvas.height * (0.15 + Math.random() * 0.42);
      this.burstAt(x, y, 42);
    }

    startCelebration() {
      this.celebrating = true;
      this.confettiShower(56);
      this.launchRandomFirework();
      setTimeout(() => this.launchRandomFirework(), 350);
      setTimeout(() => this.launchRandomFirework(), 750);
    }

    loop(now) {
      requestAnimationFrame(this.loop);
      if (!this.ctx || document.hidden || this.isScrolling) return;

      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < this.ambient.length; i++) {
        const s = this.ambient[i];
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -8) {
          s.y = h + 8;
          s.x = Math.random() * w;
        }
        if (s.x < -8) s.x = w + 8;
        else if (s.x > w + 8) s.x = -8;

        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (this.celebrating && now - this.lastRocket > 1350) {
        this.lastRocket = now;
        this.launchRandomFirework();
        if (Math.random() > 0.55) this.confettiShower(18);
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.vx *= p.friction;
        p.vy *= p.friction;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.rot += p.vRot;

        if (p.alpha <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.isConfetti) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillRect(-p.size * 0.5, -p.size * 0.25, p.size, p.size * 0.5);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.52, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  /* ----------------- Full-Volume Upbeat Party Track & SFX ----------------- */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.noiseBuffer = null;
      this.enabled = true;
      this.loopTimer = null;
      this.step = 0;

      // 128 BPM 16th-note groove (~117ms per step, 32-step 2-bar party loop)
      this.stepMs = 117;

      // Uplifting dance-pop progression: Am -> F -> C -> G
      this.bassNotes = [
        220.0, 0, 220.0, 0, 220.0, 0, 261.63, 0,
        174.61, 0, 174.61, 0, 174.61, 0, 196.0, 0,
        130.81, 0, 130.81, 0, 130.81, 0, 164.81, 0,
        196.0, 0, 196.0, 0, 246.94, 0, 196.0, 0
      ];

      this.leadNotes = [
        880.0, 0, 1046.5, 0, 987.77, 880.0, 783.99, 0,
        698.46, 0, 880.0, 0, 783.99, 698.46, 659.25, 0,
        523.25, 0, 659.25, 0, 783.99, 0, 1046.5, 0,
        987.77, 0, 880.0, 783.99, 880.0, 0, 1046.5, 0
      ];

      this.chords = {
        0: [440.0, 523.25, 659.25],
        6: [440.0, 523.25, 659.25],
        8: [349.23, 440.0, 523.25],
        14: [349.23, 440.0, 523.25],
        16: [523.25, 659.25, 783.99],
        22: [523.25, 659.25, 783.99],
        24: [392.0, 493.88, 587.33],
        30: [392.0, 493.88, 587.33]
      };
    }

    ensureCtx() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        // Compressor + full-volume master stage for clean punchy sound
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -10;
        comp.knee.value = 12;
        comp.ratio.value = 6;
        comp.attack.value = 0.003;
        comp.release.value = 0.15;

        this.master = this.ctx.createGain();
        this.master.gain.value = 0.95;

        comp.connect(this.master);
        this.master.connect(this.ctx.destination);
        this.comp = comp;

        // Pre-build noise buffer for crisp hi-hats & claps
        const len = Math.floor(this.ctx.sampleRate * 0.25);
        this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playKick(time) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.11);

      gain.gain.setValueAtTime(0.85, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

      osc.connect(gain);
      gain.connect(this.comp);
      osc.start(time);
      osc.stop(time + 0.19);
    }

    playClap(time) {
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1900;
      filter.Q.value = 1.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.48, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.comp);
      src.start(time);
      src.stop(time + 0.14);
    }

    playHat(time, open = false) {
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 7200;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(open ? 0.24 : 0.14, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + (open ? 0.11 : 0.045));

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.comp);
      src.start(time);
      src.stop(time + 0.12);
    }

    playSynth(freq, dur, type, peak, time, cutoff = 3200) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.comp);
      osc.start(time);
      osc.stop(time + dur + 0.02);
    }

    tickPartyGroove() {
      if (!this.enabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;

      if (ctx.state === 'running') {
        const now = ctx.currentTime;
        const s = this.step % 32;

        // 4-on-the-floor party kick
        if (s % 4 === 0) this.playKick(now);
        // Snappy clap on 2 & 4
        if (s % 8 === 4) this.playClap(now);
        // Offbeat hats
        if (s % 4 === 2) this.playHat(now, true);
        else if (s % 2 === 1) this.playHat(now, false);

        // Bouncy bassline (divide by 2 for deep sub punch)
        const bass = this.bassNotes[s];
        if (bass) {
          this.playSynth(bass * 0.5, 0.19, 'sawtooth', 0.34, now, 950);
        }

        // Bright party chord stabs
        if (this.chords[s]) {
          this.chords[s].forEach((f) => {
            this.playSynth(f, 0.22, 'triangle', 0.16, now, 3600);
          });
        }

        // Catchy party lead synth
        const lead = this.leadNotes[s];
        if (lead) {
          this.playSynth(lead, 0.22, 'square', 0.2, now, 4200);
        }

        this.step = (this.step + 1) % 32;
      }

      this.loopTimer = setTimeout(() => this.tickPartyGroove(), this.stepMs);
    }

    playTone(freq, duration = 0.25, type = 'triangle', gainPeak = 0.28, delay = 0) {
      const ctx = this.ensureCtx();
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime + delay;
      this.playSynth(freq, duration, type, gainPeak, now, 5000);
    }

    playChime() {
      if (!this.enabled) return;
      this.playTone(523.25, 0.2, 'triangle', 0.28, 0);
      this.playTone(659.25, 0.22, 'triangle', 0.28, 0.06);
      this.playTone(783.99, 0.3, 'sine', 0.32, 0.12);
    }

    playPop() {
      if (!this.enabled) return;
      this.playTone(880, 0.11, 'sine', 0.22, 0);
      this.playTone(1174.66, 0.16, 'triangle', 0.2, 0.05);
    }

    playFanfare() {
      if (!this.enabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, idx) => {
        this.playTone(f, 0.45, 'triangle', 0.3, idx * 0.09);
      });
      this.playTone(1318.5, 0.75, 'sine', 0.34, 0.4);
    }

    setEnabled(on) {
      this.enabled = Boolean(on);
      if (this.loopTimer) {
        clearTimeout(this.loopTimer);
        this.loopTimer = null;
      }
      if (this.enabled) {
        this.ensureCtx();
        this.tickPartyGroove();
      }
    }
  }

  window.FX = new FireworksEngine();
  window.SoundEngine = new SoundEngine();
})();
