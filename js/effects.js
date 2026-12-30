/* =========================================================
   Happy New Year 2027 — Fireworks, Confetti & Web Audio Engine
   Works 100% offline with synthesized chimes, fanfare & melody
   ========================================================= */

(function () {
  const COLORS = [
    '#ffd166', '#ff4d8d', '#00e5ff', '#a8ff78',
    '#ff9f1c', '#c77dff', '#ffffff', '#ff758f'
  ];

  /* ----------------- Canvas Fireworks & Confetti ----------------- */
  class FireworksEngine {
    constructor() {
      this.canvas = document.getElementById('fx-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.ambient = [];
      this.celebrating = false;
      this.lastRocket = 0;

      this.resize();
      window.addEventListener('resize', () => this.resize());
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
      this.ambient = [];
      const count = Math.min(48, Math.floor(window.innerWidth / 26));
      for (let i = 0; i < count; i++) {
        this.ambient.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          r: Math.random() * 2.4 + 0.8,
          vy: -(Math.random() * 0.35 + 0.12),
          vx: (Math.random() - 0.5) * 0.25,
          alpha: Math.random() * 0.55 + 0.25,
          color: COLORS[i % COLORS.length]
        });
      }
    }

    burstAt(x, y, count = 42) {
      if (!this.canvas) return;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = Math.random() * 5.8 + 1.8;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          gravity: 0.085,
          friction: 0.982,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.012,
          size: Math.random() * 4.5 + 2.2,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isConfetti: Math.random() > 0.45,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22
        });
      }
    }

    confettiShower(count = 65) {
      if (!this.canvas) return;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: -15 - Math.random() * 80,
          vx: (Math.random() - 0.5) * 3.5,
          vy: Math.random() * 3.2 + 2,
          gravity: 0.045,
          friction: 0.992,
          alpha: 1,
          decay: 0.0065,
          size: Math.random() * 6 + 4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isConfetti: true,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.18
        });
      }
    }

    launchRandomFirework() {
      if (!this.canvas) return;
      const x = this.canvas.width * (0.16 + Math.random() * 0.68);
      const y = this.canvas.height * (0.15 + Math.random() * 0.42);
      this.burstAt(x, y, 56);
    }

    startCelebration() {
      this.celebrating = true;
      this.confettiShower(90);
      this.launchRandomFirework();
      setTimeout(() => this.launchRandomFirework(), 320);
      setTimeout(() => this.launchRandomFirework(), 720);
    }

    loop(now) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Ambient sparkles
      for (const s of this.ambient) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -10) {
          s.y = this.canvas.height + 10;
          s.x = Math.random() * this.canvas.width;
        }
        if (s.x < -10) s.x = this.canvas.width + 10;
        if (s.x > this.canvas.width + 10) s.x = -10;

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (this.celebrating && now - this.lastRocket > 1150) {
        this.lastRocket = now;
        this.launchRandomFirework();
        if (Math.random() > 0.5) this.confettiShower(24);
      }

      // Active particles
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

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        if (p.isConfetti) {
          ctx.rotate(p.rot);
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      requestAnimationFrame(this.loop);
    }
  }

  /* ----------------- Web Audio Festive Music & SFX ----------------- */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.loopTimer = null;
      this.noteIndex = 0;

      // Gentle Auld Lang Syne + New Year chime motif (frequencies in Hz)
      this.melody = [
        [392.0, 0.45], // G4
        [523.25, 0.7], // C5
        [523.25, 0.35],
        [523.25, 0.45],
        [659.25, 0.7], // E5
        [587.33, 0.45], // D5
        [523.25, 0.35],
        [587.33, 0.45],
        [659.25, 0.6],
        [523.25, 0.45],
        [523.25, 0.45],
        [659.25, 0.45],
        [783.99, 0.6], // G5
        [880.0, 1.0],  // A5
        [880.0, 0.45],
        [783.99, 0.7],
        [659.25, 0.45],
        [659.25, 0.45],
        [523.25, 0.5],
        [587.33, 0.7],
        [523.25, 0.45],
        [587.33, 0.5],
        [659.25, 0.6],
        [523.25, 0.45],
        [440.0, 0.45], // A4
        [440.0, 0.45],
        [392.0, 0.55], // G4
        [523.25, 1.1]  // C5
      ];
    }

    ensureCtx() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playTone(freq, duration = 0.25, type = 'sine', gainPeak = 0.08, delay = 0) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    playChime() {
      if (!this.enabled) return;
      this.playTone(523.25, 0.22, 'triangle', 0.08, 0);
      this.playTone(659.25, 0.24, 'triangle', 0.08, 0.07);
      this.playTone(783.99, 0.34, 'sine', 0.09, 0.14);
    }

    playPop() {
      if (!this.enabled) return;
      this.playTone(880, 0.12, 'sine', 0.06, 0);
      this.playTone(1046.5, 0.18, 'triangle', 0.05, 0.05);
    }

    playFanfare() {
      if (!this.enabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, idx) => {
        this.playTone(f, 0.55, 'triangle', 0.09, idx * 0.11);
      });
      this.playTone(1318.5, 0.9, 'sine', 0.08, 0.48);
    }

    scheduleNextNote() {
      if (!this.enabled) return;
      const [freq, dur] = this.melody[this.noteIndex];
      this.playTone(freq, dur * 0.92, 'sine', 0.045, 0);
      this.playTone(freq * 0.5, dur * 0.92, 'triangle', 0.018, 0);
      this.noteIndex = (this.noteIndex + 1) % this.melody.length;
      this.loopTimer = setTimeout(() => this.scheduleNextNote(), dur * 680);
    }

    setEnabled(on) {
      this.enabled = Boolean(on);
      if (this.loopTimer) {
        clearTimeout(this.loopTimer);
        this.loopTimer = null;
      }
      if (this.enabled) {
        this.ensureCtx();
        this.scheduleNextNote();
      }
    }
  }

  window.FX = new FireworksEngine();
  window.SoundEngine = new SoundEngine();
})();
