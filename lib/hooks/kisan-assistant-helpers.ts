import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import { resolveCityAndState } from '@/lib/all-india-cities';

export const initialFarmerState: FarmerHarvestState = {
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
  state: 'Gujarat',
  rawTranscript: 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है',
};

export const initialLandingSurfaceState: A2UISurfaceState = {
  surfaceId: 'kisan-landing-surface',
  phase: 'WELCOME',
  activeLanguage: 'hi',
  isListening: false,
  isSpeaking: false,
  transcript: '',
  agentSpeechText: 'नमस्ते किसान भाई! अपनी फसल के बारे में बोलकर बताएं—जैसे आपके पास कितनी फसल है और लोकल व्यापारी क्या भाव दे रहा है?',
  farmerState: initialFarmerState,
  channelResults: null,
  storageBreakEven: null,
  components: [],
  sttStatus: { state: 'idle', message: '' },
};

export function persistLocalData(data: any, queryText: string, autoSpeak: boolean, lang: string) {
  if (typeof window === 'undefined' || !data.farmerState) return;
  const ls = localStorage;
  ls.setItem('kisan_farmer_state', JSON.stringify(data.farmerState));
  if (data.farmerState.district) {
    const loc = resolveCityAndState(data.farmerState.district);
    ls.setItem('kisan_farmer_city', loc.city);
    ls.setItem('kisan_farmer_state_name', loc.state);
  }
  ls.setItem('kisan_transcript', queryText);
  ls.setItem('kisan_auto_speak', autoSpeak ? 'true' : 'false');
  ls.setItem('kisan_speech_lang', lang);
  if (data.channelResults) ls.setItem('kisan_channel_results', JSON.stringify(data.channelResults));
  if (data.voiceNarration) ls.setItem('kisan_voice_narration', data.voiceNarration);
  if (data.storageBreakEven) ls.setItem('kisan_storage_breakeven', JSON.stringify(data.storageBreakEven));
}
