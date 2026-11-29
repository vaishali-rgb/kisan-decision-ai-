/**
 * Voice-First Engine for Kisan Decision AI
 * - Speech-to-Text (STT): Sarvam AI Saaras (/api/stt) with Web Speech preview fallback
 * - Text-to-Speech (TTS): Sarvam AI bulbul:v3 (/api/tts) with Web Speech synthesis fallback
 */

import { AudioSpeaker } from './speech-tts';

export interface SpeechListenerOptions {
  lang: string;
  onResult: (transcript: string, isFinal: boolean) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: string) => void;
  onStatusChange?: (
    status: 'idle' | 'recording' | 'transcribing_sarvam' | 'switching_openai' | 'completed' | 'failed',
    message?: string,
    provider?: string
  ) => void;
}

export class VoiceController {
  private recognition: any = null;
  private isListening: boolean = false;
  private currentLanguage: string = 'hi-IN';
  private speaker: AudioSpeaker;

  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private mediaStream: MediaStream | null = null;
  private activeListenerOptions: SpeechListenerOptions | null = null;

  constructor() {
    this.speaker = new AudioSpeaker();

    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 1;
      }
    }
  }

  public isAvailable(): boolean {
    return (
      typeof window !== 'undefined' &&
      (Boolean(this.recognition) || Boolean(navigator?.mediaDevices?.getUserMedia))
    );
  }

  public playChime(type: 'start' | 'success' | 'alert') {
    this.speaker.playChime(type);
  }

  public async startListening(options: SpeechListenerOptions) {
    if (this.isListening) {
      this.stopListening();
    }

    this.activeListenerOptions = options;
    this.currentLanguage = options.lang || 'hi-IN';
    this.recordedChunks = [];

    if (navigator?.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.mediaStream = stream;

        const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : '';

        const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
        this.mediaRecorder = recorder;

        recorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            this.recordedChunks.push(event.data);
          }
        };

        recorder.onstop = async () => {
          if (this.recordedChunks.length > 0) {
            const audioBlob = new Blob(this.recordedChunks, { type: recorder.mimeType || 'audio/webm' });
            options.onStatusChange?.('transcribing_sarvam', 'Transcribing with Sarvam AI');
            await this.sendToWhisper(audioBlob, this.currentLanguage);
          }
          this.mediaStream?.getTracks().forEach((track) => track.stop());
          this.mediaStream = null;
        };

        recorder.start(250);
        this.isListening = true;
        this.playChime('start');
        options.onStatusChange?.('recording', 'Listening to your voice...');
        options.onStart?.();
      } catch (err: any) {
        console.warn('Microphone recording error:', err);
      }
    }

    if (this.recognition) {
      try {
        this.recognition.lang = this.currentLanguage;
        this.recognition.onresult = (event: any) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              options.onResult(event.results[i][0].transcript, true);
            } else {
              interim += event.results[i][0].transcript;
            }
          }
          if (interim) {
            options.onResult(interim, false);
          }
        };

        this.recognition.onerror = (event: any) => {
          if (event.error !== 'no-speech') {
            options.onError?.(event.error);
          }
        };

        this.recognition.onend = () => {
          if (this.isListening) {
            try {
              this.recognition.start();
            } catch {}
          }
        };

        this.recognition.start();
      } catch {}
    }
  }

  public stopListening() {
    this.isListening = false;
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch {}
    }
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {}
    }
    this.activeListenerOptions?.onEnd?.();
  }

  private async sendToWhisper(audioBlob: Blob, lang: string) {
    if (!this.activeListenerOptions) return;

    try {
      this.activeListenerOptions.onStatusChange?.('transcribing_sarvam', 'Transcribing with Sarvam AI');
      const formData = new FormData();
      formData.append('file', audioBlob, 'speech.webm');
      formData.append('lang', lang);

      const res = await fetch('/api/stt', { method: 'POST', body: formData });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.transcript) {
          this.activeListenerOptions.onStatusChange?.('completed', 'Transcription completed', data.provider);
          this.activeListenerOptions.onResult(data.transcript, true);
        } else {
          this.activeListenerOptions.onStatusChange?.('failed', 'Voice services unavailable');
        }
      } else {
        this.activeListenerOptions.onStatusChange?.('failed', 'Voice services unavailable');
      }
    } catch {
      this.activeListenerOptions.onStatusChange?.('failed', 'Voice services unavailable');
    }
  }

  public async speak(text: string, lang: string = 'hi-IN', onStart?: () => void, onEnd?: () => void) {
    return this.speaker.speak(text, lang, onStart, onEnd);
  }

  public pauseSpeaking(): boolean {
    return this.speaker.pauseSpeaking();
  }

  public resumeSpeaking(): boolean {
    return this.speaker.resumeSpeaking();
  }

  public isAudioPaused(): boolean {
    return this.speaker.isAudioPaused();
  }

  public stopSpeaking() {
    this.speaker.stopSpeaking();
  }
}
