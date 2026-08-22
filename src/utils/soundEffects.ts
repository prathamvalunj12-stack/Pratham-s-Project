/**
 * Synthesizes interactive sound effects using the Web Audio API.
 * Ensures child-friendly audio feedback without requiring external audio assets.
 */

class SoundEffectsManager {
  private audioCtx: AudioContext | null = null;
  private isMuted: boolean = false;

  private getContext(): AudioContext | null {
    if (this.isMuted) return null;
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getMutedState(): boolean {
    return this.isMuted;
  }

  // Camera Shutter Click
  public playShutter(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  }

  // Pokédex Discovery Chime / Level Up
  public playDiscoveryChime(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

      gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.08);
      osc.stop(ctx.currentTime + idx * 0.08 + 0.3);
    });
  }

  // EcoPoint Coin Chime
  public playCoinSound(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(987.77, ctx.currentTime); // B5
    osc1.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.08); // E6

    osc2.frequency.setValueAtTime(987.77 * 1.5, ctx.currentTime);
    osc2.frequency.setValueAtTime(1318.51 * 1.5, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 0.35);
    osc2.stop(ctx.currentTime + 0.35);
  }

  // Badge Unlock Fanfare
  public playBadgeFanfare(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [440, 554.37, 659.25, 880, 659.25, 880]; // A4, C#5, E5, A5, E5, A5
    const durations = [0.12, 0.12, 0.12, 0.25, 0.12, 0.4];
    let startTime = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.18, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + durations[idx]);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + durations[idx]);
      startTime += durations[idx];
    });
  }

  // Advanced Bio-Acoustic Synthesized Animal Vocalizations for Pokédex Cards!
  public playAnimalSound(
    type: 'bird' | 'mammal' | 'insect' | 'amphibian' | 'marine' | 'reptile' | 'general' | string,
    speciesName?: string,
    variant: 'call' | 'song' | 'echolocation' | 'alarm' = 'call'
  ): number {
    const ctx = this.getContext();
    if (!ctx) return 0;

    const lowerName = (speciesName || '').toLowerCase();
    const duration = 1.8; // estimated playback duration in seconds

    // 1. Owl Hoot
    if (lowerName.includes('owl')) {
      const now = ctx.currentTime;
      // Hoo-hoo hooooo
      [0, 0.25, 0.6].forEach((delay, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const freq = idx === 2 ? 320 : 360;
        const len = idx === 2 ? 0.6 : 0.2;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);
        osc.frequency.exponentialRampToValueAtTime(freq - 40, now + delay + len);

        gain.gain.setValueAtTime(0, now + delay);
        gain.gain.linearRampToValueAtTime(0.2, now + delay + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + len);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + len);
      });
      return 1.4;
    }

    // 2. Wolf / Coyote Howl
    if (lowerName.includes('wolf') || lowerName.includes('coyote')) {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.6);
      osc.frequency.setValueAtTime(480, now + 1.0);
      osc.frequency.exponentialRampToValueAtTime(180, now + 1.8);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.3);
      gain.gain.setValueAtTime(0.25, now + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

      // Filter for smooth acoustic body resonance
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.8);
      return 1.8;
    }

    // 3. Bat Echolocation / Squeak
    if (lowerName.includes('bat')) {
      const now = ctx.currentTime;
      for (let i = 0; i < 6; i++) {
        const delay = i * 0.12;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(3800 + (i % 2 === 0 ? 400 : 0), now + delay);
        osc.frequency.exponentialRampToValueAtTime(1800, now + delay + 0.05);

        gain.gain.setValueAtTime(0.18, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.05);
      }
      return 1.0;
    }

    // 4. Whale / Marine Cetacean Song
    if (type === 'marine' || lowerName.includes('whale') || lowerName.includes('dolphin')) {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (lowerName.includes('dolphin')) {
        // High whistle sweep + click
        for (let i = 0; i < 4; i++) {
          const delay = i * 0.2;
          const oscD = ctx.createOscillator();
          const gainD = ctx.createGain();
          oscD.type = 'sine';
          oscD.frequency.setValueAtTime(2400, now + delay);
          oscD.frequency.exponentialRampToValueAtTime(3800, now + delay + 0.12);

          gainD.gain.setValueAtTime(0.15, now + delay);
          gainD.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.15);

          oscD.connect(gainD);
          gainD.connect(ctx.destination);
          oscD.start(now + delay);
          oscD.stop(now + delay + 0.15);
        }
        return 1.2;
      }

      // Whale deep sweep
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.8);
      osc.frequency.exponentialRampToValueAtTime(110, now + 1.8);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.8);
      return 1.8;
    }

    // 5. General Bird / Songbird
    if (type === 'bird' || lowerName.includes('jay') || lowerName.includes('robin') || lowerName.includes('sparrow') || lowerName.includes('eagle') || lowerName.includes('hawk')) {
      const now = ctx.currentTime;
      if (lowerName.includes('hawk') || lowerName.includes('eagle')) {
        // High screech sweep
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(3200, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.8);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2000, now);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.8);
        return 0.8;
      }

      // Melodic songbird 4-note motif
      const freqs = variant === 'song' ? [2600, 3100, 2800, 3400, 3900] : [2800, 3200, 2900, 3500];
      freqs.forEach((f, idx) => {
        const delay = idx * 0.14;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + delay);
        osc.frequency.exponentialRampToValueAtTime(f + 250, now + delay + 0.06);
        osc.frequency.exponentialRampToValueAtTime(f - 150, now + delay + 0.12);

        gain.gain.setValueAtTime(0, now + delay);
        gain.gain.linearRampToValueAtTime(0.18, now + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.12);
      });
      return freqs.length * 0.14 + 0.1;
    }

    // 6. Amphibian / Frog
    if (type === 'amphibian' || lowerName.includes('frog') || lowerName.includes('toad')) {
      const now = ctx.currentTime;
      // Double croak ribbit
      [0, 0.22].forEach((delay) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, now + delay);
        osc.frequency.linearRampToValueAtTime(240, now + delay + 0.08);
        osc.frequency.linearRampToValueAtTime(110, now + delay + 0.16);

        gain.gain.setValueAtTime(0.2, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.18);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.18);
      });
      return 0.6;
    }

    // 7. Insect (Bee / Butterfly / Cricket / Cicada)
    if (type === 'insect' || lowerName.includes('bee') || lowerName.includes('butterfly') || lowerName.includes('cricket') || lowerName.includes('caterpillar')) {
      const now = ctx.currentTime;
      if (lowerName.includes('cricket')) {
        // High frequency stridulation pulses
        for (let i = 0; i < 5; i++) {
          const delay = i * 0.08;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(4500, now + delay);

          gain.gain.setValueAtTime(0.15, now + delay);
          gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.05);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + delay);
          osc.stop(now + delay + 0.05);
        }
        return 0.5;
      }

      // Friendly wing buzz / vibration sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(260, now + 0.3);
      osc.frequency.linearRampToValueAtTime(210, now + 0.6);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.6);
      return 0.6;
    }

    // 8. Mammal (Fox, Bear, Cat, Dog, Panda, Deer)
    if (type === 'mammal' || lowerName.includes('fox') || lowerName.includes('panda') || lowerName.includes('bear') || lowerName.includes('cat') || lowerName.includes('deer')) {
      const now = ctx.currentTime;
      if (lowerName.includes('fox')) {
        // High short bark call
        [0, 0.25].forEach((delay) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(650, now + delay);
          osc.frequency.exponentialRampToValueAtTime(320, now + delay + 0.12);

          gain.gain.setValueAtTime(0.2, now + delay);
          gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.12);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + delay);
          osc.stop(now + delay + 0.12);
        });
        return 0.5;
      }

      // Warm low frequency growl / roar / vocalization
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.7);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.7);
      return 0.7;
    }

    // Default friendly discovery chime fallback
    this.playDiscoveryChime();
    return 0.8;
  }
}

export const soundEffects = new SoundEffectsManager();
