export class AudioSpeaker {
  private currentAudio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      this.voices = window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        this.voices = window.speechSynthesis.getVoices();
      };
    }
  }

  public playChime(type: 'start' | 'success' | 'alert') {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!this.audioCtx) this.audioCtx = new AudioCtxClass();
      const ctx = this.audioCtx;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === 'start') {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'success') {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        osc.frequency.setValueAtTime(783.99, now + 0.2);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else {
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.1);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch {
      // AudioContext unavailable
    }
  }

  public async speak(
    text: string,
    lang: string = 'hi-IN',
    onStart?: () => void,
    onEnd?: () => void
  ) {
    if (typeof window === 'undefined') return;

    this.stopSpeaking();
    this.playChime('success');

    const hasGujarati = /[\u0A80-\u0AFF]/.test(text) || lang.startsWith('gu');
    const hasDevanagari = /[\u0900-\u097F]/.test(text) || lang.startsWith('hi');
    const isEnglish = (lang && lang.toLowerCase().startsWith('en')) || (/^[a-zA-Z0-9\s.,₹!?'"-]+$/.test(text) && !/[\u0900-\u097F\u0A80-\u0AFF]/.test(text));
    const targetLang = isEnglish ? 'en-IN' : (lang || (hasGujarati ? 'gu-IN' : hasDevanagari ? 'hi-IN' : 'en-IN'));

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          language: targetLang,
          speaker: 'priya',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.audioBase64) {
          const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
          this.currentAudio = audio;

          audio.onplay = () => onStart?.();
          audio.onended = () => {
            this.currentAudio = null;
            onEnd?.();
          };
          audio.onerror = () => {
            this.currentAudio = null;
            this.fallbackBrowserSpeak(text, targetLang, onStart, onEnd);
          };

          await audio.play();
          return;
        }
      }
    } catch (err) {
      console.warn('Sarvam TTS fetch failed, using browser fallback:', err);
    }

    this.fallbackBrowserSpeak(text, targetLang, onStart, onEnd);
  }

  private fallbackBrowserSpeak(
    text: string,
    targetLang: string,
    onStart?: () => void,
    onEnd?: () => void
  ) {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      onEnd?.();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {}

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLang;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const availableVoices = this.voices.length > 0 ? this.voices : window.speechSynthesis.getVoices();
    const targetPrefix = targetLang.split('-')[0].toLowerCase();
    const matchingVoice = availableVoices.find(
      (v) => v.lang.toLowerCase().startsWith(targetPrefix) || v.lang.toLowerCase().includes(targetPrefix)
    );

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
  }

  public pauseSpeaking(): boolean {
    if (this.currentAudio && !this.currentAudio.paused) {
      this.currentAudio.pause();
      return true;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      return true;
    }
    return false;
  }

  public resumeSpeaking(): boolean {
    if (this.currentAudio && this.currentAudio.paused) {
      this.currentAudio.play();
      return true;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      return true;
    }
    return false;
  }

  public isAudioPaused(): boolean {
    if (this.currentAudio) return this.currentAudio.paused;
    if (typeof window !== 'undefined' && window.speechSynthesis) return window.speechSynthesis.paused;
    return false;
  }

  public stopSpeaking() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {}
      this.currentAudio = null;
    }

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
  }
}
