import { A2UISurfaceState } from '@/lib/agent-state';
import { normalizeLangCode, getTranslations } from '@/lib/i18n';
import { resolveCityAndState } from '@/lib/all-india-cities';

export const initialDashboardSurfaceState: A2UISurfaceState = {
  surfaceId: 'kisan-dashboard-surface',
  phase: 'RESULTS',
  activeLanguage: 'hi',
  isListening: false,
  isSpeaking: false,
  transcript: 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है',
  agentSpeechText:
    'किसान भाई, हमने हिसाब लगा लिया है। आपके लिए सबसे अच्छा विकल्प नवसारी सब्जी मंडी है। गाड़ी भाड़ा और सारे मंडी खर्च काटने के बाद भी आपको खेत पर बेचने से कुल 1,285 रुपये ज्यादा मिलेंगे।',
  farmerState: {
    cropKey: 'okra',
    cropName: 'Okra (Bhindi)',
    cropNameHi: 'भिंडी (Okra)',
    cropNameGu: 'ભીંડા (Okra)',
    quantityQuintals: 6,
    localOfferPerQuintal: 2550,
    cashDeadlineDays: null,
    cashDeadlineLabel: 'Flexible',
    cashDeadlineLabelHi: 'लचीला',
    cashDeadlineLabelGu: 'સામાન્ય',
    district: 'Navsari',
    rawTranscript: 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है',
  },
  channelResults: null,
  storageBreakEven: null,
  components: [],
  sttStatus: { state: 'idle', message: '' },
};

export function getInitialDashboardSurfaceState(): A2UISurfaceState {
  if (typeof window === 'undefined') return initialDashboardSurfaceState;
  try {
    const savedLang = localStorage.getItem('kisan_speech_lang') || 'hi-IN';
    const langCode = normalizeLangCode(savedLang);
    const savedState = localStorage.getItem('kisan_farmer_state');
    const savedTranscript = localStorage.getItem('kisan_transcript');
    const savedNarration = localStorage.getItem('kisan_voice_narration');
    const savedChannels = localStorage.getItem('kisan_channel_results');
    const savedStorage = localStorage.getItem('kisan_storage_breakeven');

    if (savedState) {
      const parsed = JSON.parse(savedState);
      return {
        ...initialDashboardSurfaceState,
        activeLanguage: langCode,
        transcript: savedTranscript || parsed.rawTranscript || '',
        agentSpeechText: savedNarration || '',
        farmerState: parsed,
        channelResults: savedChannels ? JSON.parse(savedChannels) : null,
        storageBreakEven: savedStorage ? JSON.parse(savedStorage) : null,
      };
    }
  } catch (e) {
    console.warn('Dashboard lazy init error:', e);
  }
  return initialDashboardSurfaceState;
}

export function persistDashboardStorage(data: any, queryText: string, lang: string, district: string) {
  if (typeof window === 'undefined' || !data.farmerState) return;
  const ls = localStorage;
  const loc = resolveCityAndState(district || data.farmerState.district);
  ls.setItem('kisan_farmer_state', JSON.stringify({ ...data.farmerState, district: loc.city, state: loc.state }));
  ls.setItem('kisan_farmer_city', loc.city);
  ls.setItem('kisan_farmer_state_name', loc.state);
  ls.setItem('kisan_transcript', queryText);
  ls.setItem('kisan_speech_lang', lang);
  if (data.channelResults) ls.setItem('kisan_channel_results', JSON.stringify(data.channelResults));
  if (data.voiceNarration) ls.setItem('kisan_voice_narration', data.voiceNarration);
  if (data.storageBreakEven) ls.setItem('kisan_storage_breakeven', JSON.stringify(data.storageBreakEven));
}

export function initDashboardOnMount(
  vc: any,
  setSpeechLang: (l: string) => void,
  setSurfaceState: React.Dispatch<React.SetStateAction<A2UISurfaceState>>,
  processTranscript: (t: string, auto: boolean, code: string, lang: string, city: string) => void
) {
  const savedLang = typeof window !== 'undefined' ? localStorage.getItem('kisan_speech_lang') : null;
  const curLang = savedLang || 'hi-IN';
  if (savedLang) setSpeechLang(savedLang);
  const curCode = normalizeLangCode(curLang);
  const curT = getTranslations(curCode);
  const savedCity = typeof window !== 'undefined' ? localStorage.getItem('kisan_farmer_city') : null;

  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('kisan_farmer_state');
      const savedTranscript = localStorage.getItem('kisan_transcript');
      const autoSpeak = localStorage.getItem('kisan_auto_speak') === 'true';
      if (autoSpeak) localStorage.removeItem('kisan_auto_speak');
      const savedChannels = localStorage.getItem('kisan_channel_results');
      const savedNarration = localStorage.getItem('kisan_voice_narration');

      if (saved && savedChannels && savedNarration) {
        const parsed = JSON.parse(saved);
        setSurfaceState((p) => ({
          ...p,
          activeLanguage: curCode,
          transcript: savedTranscript || parsed?.rawTranscript || '',
          farmerState: parsed,
          channelResults: JSON.parse(savedChannels),
          agentSpeechText: savedNarration,
        }));
        if (autoSpeak && vc && savedNarration) {
          vc.speak(savedNarration, curLang,
            () => setSurfaceState((p) => ({ ...p, isSpeaking: true })),
            () => setSurfaceState((p) => ({ ...p, isSpeaking: false }))
          );
        }
        return;
      } else if (saved) {
        const parsed = JSON.parse(saved);
        processTranscript(savedTranscript || curT.defaultFarmerQuery, autoSpeak, curCode, curLang, savedCity || parsed?.district || 'Navsari');
        return;
      }
    } catch (e) {
      console.warn('Error reading localStorage:', e);
    }
  }

  processTranscript(curT.defaultFarmerQuery, false, curCode, curLang, savedCity || 'Navsari');
}
