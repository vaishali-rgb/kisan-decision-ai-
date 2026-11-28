import { A2UISurfaceState } from '@/lib/agent-state';

export const initialDashboardSurfaceState: A2UISurfaceState = {
  surfaceId: 'kisan-dashboard-surface',
  phase: 'RESULTS',
  activeLanguage: 'hi',
  isListening: false,
  isSpeaking: false,
  transcript: 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए',
  agentSpeechText:
    'किसान भाई, हमने हिसाब लगा लिया है। आपके लिए सबसे अच्छा विकल्प नवसारी सब्जी मंडी है। गाड़ी भाड़ा और सारे मंडी खर्च काटने के बाद भी आपको खेत पर बेचने से कुल 1,285 रुपये ज्यादा मिलेंगे।',
  farmerState: {
    cropKey: 'okra',
    cropName: 'Okra (Bhindi)',
    cropNameHi: 'भिंडी (Okra)',
    cropNameGu: 'ભીંડા (Okra)',
    quantityQuintals: 6,
    localOfferPerQuintal: 2550,
    cashDeadlineDays: 0,
    cashDeadlineLabel: 'Today (Immediate Cash)',
    cashDeadlineLabelHi: 'आज ही (अति आवश्यक)',
    cashDeadlineLabelGu: 'આજે જ (તાત્કાલિક રોકડ)',
    district: 'Navsari',
    rawTranscript: 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए',
  },
  channelResults: null,
  storageBreakEven: null,
  components: [],
  sttStatus: { state: 'idle', message: '' },
};
