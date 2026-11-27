/**
 * Browser-native Web Speech API wrapper for Voice-First Interaction
 * 
 * Works 100% free with no API keys.
 * Supports Hindi (hi-IN) and Indian English (en-IN).
 */

export interface SpeechListenerOptions {
  lang: string;
  onResult: (transcript: string, isFinal: boolean) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: string) => void;
}

export class VoiceController {
  private recognition: any = null;
  private isListening: boolean = false;
  private currentLanguage: string = 'hi-IN';
  private audioCtx: AudioContext | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 1;
      }

      if (window.speechSynthesis) {
        this.voices = window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          this.voices = window.speechSynthesis.getVoices();
        };
      }
    }
  }

  public isAvailable(): boolean {
    return this.recognition !== null;
  }

  // Play pleasant earcon chime to confirm mic is active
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
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else {
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.setValueAtTime(280, now + 0.1);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch {
      // AudioContext unavailable or blocked
    }
  }

  public startListening(options: SpeechListenerOptions) {
    if (!this.recognition) {
      options.onError?.('Speech recognition is not supported in this browser.');
      return;
    }

    if (this.isListening) {
      this.stopListening();
    }

    this.currentLanguage = options.lang || 'hi-IN';
    this.recognition.lang = this.currentLanguage;

    this.recognition.onstart = () => {
      this.isListening = true;
      this.playChime('start');
      options.onStart?.();
    };

    this.recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      const activeText = finalTranscript || interimTranscript;
      options.onResult(activeText.trim(), Boolean(finalTranscript));
    };

    this.recognition.onerror = (event: any) => {
      options.onError?.(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      options.onEnd?.();
    };

    try {
      this.recognition.start();
    } catch (e: any) {
      options.onError?.(e.message);
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch {}
      this.isListening = false;
    }
  }

  /**
   * Speak back in natural Gujarati, Hindi or Indian English voice
   */
  public speak(
    text: string,
    lang: string = 'en-IN',
    onStart?: () => void,
    onEnd?: () => void
  ) {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    // Detect script from text
    const hasGujarati = /[\u0A80-\u0AFF]/.test(text) || lang.startsWith('gu');
    const hasDevanagari = /[\u0900-\u097F]/.test(text) || lang.startsWith('hi');
    const targetLang = hasGujarati ? 'gu-IN' : hasDevanagari ? 'hi-IN' : (lang || 'en-IN');

    // Chrome resume workaround
    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {}

    // Play subtle audio earcon to confirm sound output
    this.playChime('success');

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLang;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    // Pick best matching voice from available system voices
    const availableVoices = this.voices.length > 0 ? this.voices : window.speechSynthesis.getVoices();
    let matchingVoice: SpeechSynthesisVoice | undefined;

    if (hasGujarati) {
      // 1. Look for native Gujarati voice
      matchingVoice = availableVoices.find(
        (v) =>
          v.lang.toLowerCase().includes('gu') ||
          v.name.toLowerCase().includes('gujarati') ||
          v.name.toLowerCase().includes('dhwani') ||
          v.name.toLowerCase().includes('niranjan')
      );
      // 2. If OS has no Gujarati TTS, fall back to Hindi voice (phonetically compatible)
      if (!matchingVoice) {
        matchingVoice = availableVoices.find(
          (v) =>
            v.lang.toLowerCase().includes('hi') ||
            v.name.toLowerCase().includes('hindi') ||
            v.name.toLowerCase().includes('kalpana') ||
            v.name.toLowerCase().includes('hemant')
        );
      }
    } else if (hasDevanagari) {
      // Look for Hindi voice
      matchingVoice = availableVoices.find(
        (v) =>
          v.lang.toLowerCase().includes('hi') ||
          v.name.toLowerCase().includes('hindi') ||
          v.name.toLowerCase().includes('kalpana') ||
          v.name.toLowerCase().includes('hemant')
      );
    } else {
      // Look for English voice (prefer Indian English, then any English)
      matchingVoice =
        availableVoices.find((v) => v.lang.toLowerCase().includes('en-in')) ||
        availableVoices.find((v) => v.lang.toLowerCase().startsWith('en'));
    }

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = (e) => {
      console.warn('Speech synthesis error:', e);
      onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  }

  public stopSpeaking() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }
}
