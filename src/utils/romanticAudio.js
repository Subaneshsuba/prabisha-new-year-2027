/**
 * Romantic Cinematic Audio Engine
 *
 * Uses a custom MP3 track when configured in siteConfig.audio.customTrackUrl.
 * Otherwise, synthesizes a warm, lush, royalty-free ambient piano & string pad
 * nocturne directly in the browser via the Web Audio API — guaranteeing zero
 * missing audio assets and silky-smooth playback with fade-in/fade-out.
 */

const CHORD_PROGRESSION = [
  // Fmaj7 — tender, luminous opening
  { bass: 174.61, pad: [261.63, 329.63, 392.0, 440.0], melody: [523.25, 659.25, 587.33, 523.25] },
  // Dm9 — warm nostalgia
  { bass: 146.83, pad: [220.0, 261.63, 329.63, 392.0], melody: [440.0, 523.25, 659.25, 440.0] },
  // Bbmaj7 — sweeping romance
  { bass: 116.54, pad: [233.08, 293.66, 349.23, 440.0], melody: [587.33, 523.25, 440.0, 392.0] },
  // Csus4 -> Cadd9 — golden resolution
  { bass: 130.81, pad: [261.63, 293.66, 349.23, 392.0], melody: [523.25, 587.33, 659.25, 783.99] },
];

class RomanticAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 0.42;
    this.chordIndex = 0;
    this.loopTimer = null;
    this.noteTimers = [];
    this.customAudio = null;
    this.mode = 'synth'; // 'synth' | 'file'
  }

  configure(customTrackUrl, initialVolume = 0.42) {
    this.volume = initialVolume;
    if (customTrackUrl) {
      this.mode = 'file';
      if (!this.customAudio) {
        this.customAudio = new Audio(customTrackUrl);
        this.customAudio.loop = true;
        this.customAudio.preload = 'auto';
        this.customAudio.volume = this.isMuted ? 0 : this.volume;
      }
    } else {
      this.mode = 'synth';
    }
  }

  _ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    // Subtle stereo-like warm echo bus (reverb impression without heavy IR files)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, this.ctx.currentTime);
    filter.Q.setValueAtTime(0.6, this.ctx.currentTime);

    this.delayNode = this.ctx.createDelay(1.2);
    this.delayNode.delayTime.setValueAtTime(0.42, this.ctx.currentTime);

    const feedback = this.ctx.createGain();
    feedback.gain.setValueAtTime(0.32, this.ctx.currentTime);

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1400, this.ctx.currentTime);

    const wetGain = this.ctx.createGain();
    wetGain.gain.setValueAtTime(0.28, this.ctx.currentTime);

    filter.connect(this.masterGain);
    filter.connect(this.delayNode);
    this.delayNode.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(this.delayNode);
    delayFilter.connect(wetGain);
    wetGain.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
    this.inputBus = filter;
    return true;
  }

  _playPadVoice(freq, startTime, duration, peak = 0.045) {
    if (!this.ctx || !this.inputBus) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const voiceGain = this.ctx.createGain();
    const voiceFilter = this.ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.0025, startTime); // gentle chorusing

    voiceFilter.type = 'lowpass';
    voiceFilter.frequency.setValueAtTime(920, startTime);

    voiceGain.gain.setValueAtTime(0.0001, startTime);
    voiceGain.gain.linearRampToValueAtTime(peak, startTime + 1.8);
    voiceGain.gain.exponentialRampToValueAtTime(peak * 0.72, startTime + duration - 1.5);
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.8);

    osc1.connect(voiceFilter);
    osc2.connect(voiceFilter);
    voiceFilter.connect(voiceGain);
    voiceGain.connect(this.inputBus);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 1.0);
    osc2.stop(startTime + duration + 1.0);
  }

  _playPianoNote(freq, startTime, duration = 2.6, peak = 0.085) {
    if (!this.ctx || !this.inputBus) return;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const harmGain = this.ctx.createGain();

    osc.type = 'sine';
    harmonic.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.035);
    gain.gain.exponentialRampToValueAtTime(peak * 0.28, startTime + 0.75);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    harmGain.gain.setValueAtTime(0.0001, startTime);
    harmGain.gain.linearRampToValueAtTime(peak * 0.22, startTime + 0.02);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.9);

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(this.inputBus);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration + 0.2);
    harmonic.stop(startTime + duration + 0.2);
  }

  _scheduleBar() {
    if (!this.isPlaying || !this.ctx) return;

    const chord = CHORD_PROGRESSION[this.chordIndex % CHORD_PROGRESSION.length];
    const now = this.ctx.currentTime + 0.05;
    const barDuration = 5.6;

    // Warm sub-bass note
    this._playPadVoice(chord.bass, now, barDuration, 0.075);

    // Shimmering string pad chord
    chord.pad.forEach((freq) => {
      this._playPadVoice(freq, now, barDuration, 0.032);
    });

    // Delicate romantic piano arpeggio
    chord.melody.forEach((freq, i) => {
      const noteTime = now + 0.35 + i * 1.25;
      this._playPianoNote(freq, noteTime, 2.8, i === 0 ? 0.09 : 0.07);
    });

    // Occasional high celesta sparkle
    if (this.chordIndex % 2 === 1) {
      this._playPianoNote(chord.melody[0] * 2, now + 3.2, 2.2, 0.028);
    }

    this.chordIndex += 1;
    this.loopTimer = window.setTimeout(() => this._scheduleBar(), barDuration * 1000 - 120);
  }

  _clearTimers() {
    if (this.loopTimer) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    this.noteTimers.forEach((t) => window.clearTimeout(t));
    this.noteTimers = [];
  }

  async play() {
    if (this.mode === 'file' && this.customAudio) {
      try {
        this.customAudio.volume = this.isMuted ? 0 : this.volume;
        await this.customAudio.play();
        this.isPlaying = true;
      } catch {
        this.isPlaying = false;
      }
      return this.isPlaying;
    }

    if (!this._ensureContext()) return false;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;
    const targetGain = this.isMuted ? 0.0001 : Math.max(0.0001, this.volume);
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), this.ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 1.2);
    this._scheduleBar();
    return true;
  }

  pause() {
    this.isPlaying = false;
    this._clearTimers();

    if (this.mode === 'file' && this.customAudio) {
      this.customAudio.pause();
      return;
    }

    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.45);
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.mode === 'file' && this.customAudio) {
      this.customAudio.volume = muted ? 0 : this.volume;
      return;
    }
    if (this.ctx && this.masterGain && this.isPlaying) {
      const target = muted ? 0.0001 : Math.max(0.0001, this.volume);
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(target, this.ctx.currentTime + 0.25);
    }
  }

  setVolume(vol) {
    const clamped = Math.min(1, Math.max(0, vol));
    this.volume = clamped;
    if (this.mode === 'file' && this.customAudio) {
      this.customAudio.volume = this.isMuted ? 0 : clamped;
      return;
    }
    if (this.ctx && this.masterGain && this.isPlaying && !this.isMuted) {
      const target = Math.max(0.0001, clamped);
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(target, this.ctx.currentTime + 0.15);
    }
  }
}

export const romanticAudio = new RomanticAudioEngine();
