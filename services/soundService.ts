
class SoundService {
  private ctx: AudioContext | null = null;

  private init() {
    try {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {
          // Silent catch for autoplay policy
        });
      }
    } catch (e) {
      console.warn("AudioContext could not be initialized", e);
    }
  }

  private createOscillator(freq: number, type: OscillatorType, duration: number, volume: number) {
    this.init();
    if (!this.ctx || this.ctx.state === 'suspended') return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Ignore audio errors
    }
  }

  playClick() {
    this.createOscillator(800, 'sine', 0.05, 0.1);
  }

  playTyping() {
    const freq = 400 + Math.random() * 200;
    this.createOscillator(freq, 'sine', 0.03, 0.05);
  }

  playAlert() {
    this.createOscillator(1200, 'triangle', 0.1, 0.2);
    setTimeout(() => this.createOscillator(1000, 'triangle', 0.1, 0.2), 100);
  }

  playError() {
    this.createOscillator(150, 'sawtooth', 0.3, 0.15);
  }

  playSuccess() {
    this.createOscillator(880, 'sine', 0.1, 0.1);
    setTimeout(() => this.createOscillator(1760, 'sine', 0.1, 0.1), 100);
  }
}

export const soundService = new SoundService();
