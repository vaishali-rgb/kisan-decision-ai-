'use client';

import React, { useState } from 'react';
import { A2UISurfaceState } from '@/lib/agent-state';
import { ProgressStepper } from './ProgressStepper';
import { RecommendationHeroCard } from './agent-ui/RecommendationHeroCard';
import { NetRealizationBarChart } from './agent-ui/NetRealizationBarChart';
import { SellingChannelDeck } from './agent-ui/SellingChannelDeck';
import { AgentDialogueBubble } from './agent-ui/AgentDialogueBubble';
import { DeductionBreakdownSheet } from './agent-ui/DeductionBreakdownSheet';
import { StorageBreakEvenModal } from './agent-ui/StorageBreakEvenCard';
import { DataSourceTrustBadge } from './agent-ui/DataSourceTrustBadge';
import { WeatherAdvisoryCard } from './agent-ui/WeatherAdvisoryCard';
import { VoiceControlBar } from './agent-ui/VoiceControlBar';
import MeadowRiseFooter from '@/components/ui/meadow-rise-footer';
import { ArrowLeft, Sprout, Edit3, Globe } from 'lucide-react';
import { getLanguageByCode } from '@/lib/languages';

interface MarketDecisionDashboardProps {
  surfaceState: A2UISurfaceState;
  onBackToLanding: () => void;
  onEditHarvest: () => void;
  onToggleMic: () => void;
  onReplaySpeech: () => void;
  onReset: () => void;
  speechLang: string;
  onLanguageChange: (lang: string) => void;
  onOpenAllLanguages: () => void;
}

export const MarketDecisionDashboard: React.FC<MarketDecisionDashboardProps> = ({
  surfaceState,
  onBackToLanding,
  onEditHarvest,
  onToggleMic,
  onReplaySpeech,
  onReset,
  speechLang,
  onLanguageChange,
  onOpenAllLanguages,
}) => {
  const currentLangMeta = getLanguageByCode(speechLang);
  const [selectedBreakdownChannelId, setSelectedBreakdownChannelId] = useState<string | null>(null);
  const [isStorageModalOpen, setIsStorageModalOpen] = useState<boolean>(false);

  const {
    activeLanguage = 'hi',
    isListening,
    isSpeaking,
    agentSpeechText,
    farmerState,
    channelResults,
    storageBreakEven,
  } = surfaceState;

  if (!farmerState || !channelResults) {
    return null;
  }

  // Active channel for breakdown sheet
  const activeBreakdownChannel = channelResults.find(
    (c) => c.channelId === selectedBreakdownChannelId
  );

  // Best recommended channel
  const recommendedChannel =
    channelResults.find((c) => c.status === 'RECOMMENDED') || channelResults[0];

  return (
    <div className="w-full min-h-screen flex flex-col justify-between overflow-x-hidden">
      <main className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-4 md:py-6 flex flex-col items-center relative flex-1">
        {/* Top Header Navigation */}
        <header className="w-full flex items-center justify-between pb-4 mb-4 border-b border-[#D9D5C5]">
          {/* Back to Landing Page / Harvest Details Button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToLanding}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#145A3A] hover:text-[#0C3D2B] bg-[#F1EFE5] hover:bg-[#E2DFD2] px-3.5 py-2 rounded-full transition-all active:scale-95 border border-[#D9D5C5] shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              <span>
                {activeLanguage === 'gu'
                  ? 'પાક વિગતો પર પાછા જાઓ'
                  : activeLanguage === 'en'
                  ? 'Back to Harvest Details'
                  : 'वापस: फसल विवरण बदलें'}
              </span>
            </button>

            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#145A3A] text-white flex items-center justify-center">
                <Sprout className="w-4 h-4" />
              </div>
              <span className="font-black text-[#172338] text-sm">Kisan Decision AI</span>
            </div>
          </div>

          {/* Multilingual Selector: 3 Quick Access + All 22 Languages Modal Trigger */}
          <div className="flex items-center bg-[#F1EFE5] p-1 rounded-full border border-[#D9D5C5] shadow-xs gap-0.5">
            <button
              onClick={() => onLanguageChange('gu-IN')}
              className={`text-xs font-bold px-2.5 sm:px-3 py-1.2 rounded-full transition-all active:scale-95 ${
                speechLang === 'gu-IN'
                  ? 'bg-[#145A3A] text-white font-black shadow-xs'
                  : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
              }`}
            >
              ગુજરાતી
            </button>
            <button
              onClick={() => onLanguageChange('hi-IN')}
              className={`text-xs font-bold px-2.5 sm:px-3 py-1.2 rounded-full transition-all active:scale-95 ${
                speechLang === 'hi-IN'
                  ? 'bg-[#145A3A] text-white font-black shadow-xs'
                  : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
              }`}
            >
              हिंदी
            </button>
            <button
              onClick={() => onLanguageChange('en-IN')}
              className={`text-xs font-bold px-2.5 sm:px-3 py-1.2 rounded-full transition-all active:scale-95 ${
                speechLang === 'en-IN'
                  ? 'bg-[#145A3A] text-white font-black shadow-xs'
                  : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
              }`}
            >
              English
            </button>

            {/* 22 Languages Modal Trigger Button */}
            <button
              type="button"
              onClick={onOpenAllLanguages}
              className={`text-xs font-bold px-2.5 sm:px-3 py-1.2 rounded-full transition-all active:scale-95 flex items-center gap-1.5 border ${
                !['gu-IN', 'hi-IN', 'en-IN'].includes(speechLang)
                  ? 'bg-[#145A3A] text-white font-black shadow-xs border-[#145A3A]'
                  : 'bg-white text-[#145A3A] hover:bg-[#E2DFD2] border-[#D9D5C5] font-extrabold'
              }`}
              title="All 22 Official Indian Languages"
            >
              <Globe className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>
                {!['gu-IN', 'hi-IN', 'en-IN'].includes(speechLang)
                  ? currentLangMeta.nativeName
                  : '+19 भाषाएं'}
              </span>
            </button>
          </div>
        </header>

        {/* 4-Stage Stepper: Culminating in Step 4 Recommendation */}
        <ProgressStepper currentStep="recommendation" activeLanguage={activeLanguage} />

        {/* Dashboard Title & Active Harvest Badge */}
        <div className="w-full max-w-xl mx-auto mb-4 bg-white/90 backdrop-blur-sm border border-[#D9D5C5] rounded-3xl p-4 md:p-5 shadow-xs text-left animate-fade-up">
          <div className="flex items-center justify-between gap-2 mb-2">
            <button
              onClick={onEditHarvest}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#145A3A] hover:text-[#0C3D2B] bg-[#F1EFE5] hover:bg-[#E2DFD2] px-3 py-1.5 rounded-full transition-all active:scale-95 border border-[#D9D5C5]"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>
                {activeLanguage === 'gu'
                  ? 'પાક વિગતો બદલો'
                  : activeLanguage === 'en'
                  ? 'Edit Harvest Details'
                  : 'फसल विवरण बदलें'}
              </span>
            </button>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#FAF9F4] text-[#172338] px-3 py-1 rounded-full border border-[#D9D5C5]">
              <span>
                {activeLanguage === 'gu'
                  ? farmerState.cropNameGu || farmerState.cropName
                  : activeLanguage === 'en'
                  ? farmerState.cropName
                  : farmerState.cropNameHi || farmerState.cropName} · {farmerState.quantityQuintals}{' '}
                {activeLanguage === 'gu' ? 'ક્વિન્ટલ' : activeLanguage === 'en' ? 'qtl' : 'क्विंटल'}
              </span>
            </div>
          </div>

          <h1 className="text-xl md:text-2xl font-black text-[#172338] tracking-tight">
            {activeLanguage === 'gu'
              ? 'તમારો સ્માર્ટ વેચાણ નિર્ણય'
              : activeLanguage === 'en'
              ? 'Your Smart Selling Decision'
              : 'आपका स्मार्ट बिक्री निर्णय'}
          </h1>
          <p className="text-xs text-slate-600 font-medium mt-0.5">
            {activeLanguage === 'gu'
              ? 'વાસ્તવિક પરિવહન, હમાલી અને મંડી સેસ ગણતરી આધારિત નિર્ણય'
              : activeLanguage === 'en'
              ? 'Precision fintech decision model factoring transport, handling, and market fees'
              : 'वाहन भाड़ा, मजदूरी व मंडी शुल्क काट कर शुद्ध मुनाफे का पारदर्शी विश्लेषण'}
          </p>
        </div>

        {/* AI Voice Assistant Explanation Panel ("निर्णय साथी") */}
        <AgentDialogueBubble
          speechText={agentSpeechText}
          isSpeaking={isSpeaking}
          onReplaySpeech={onReplaySpeech}
          activeLanguage={activeLanguage}
        />

        {/* Section 4.B: RECOMMENDATION HERO CARD */}
        {recommendedChannel && (
          <RecommendationHeroCard
            recommendedChannel={recommendedChannel}
            onReplaySpeech={onReplaySpeech}
            isSpeaking={isSpeaking}
            activeLanguage={activeLanguage}
          />
        )}

        {/* Live Weather & Transit Spoilage Advisory (data.gov.in / IMD Agromet) */}
        <WeatherAdvisoryCard
          district={recommendedChannel?.channelName.includes('बारडोली') || recommendedChannel?.channelName.includes('Bardoli') ? 'Bardoli' : 'Navsari'}
          cropName={farmerState.cropName}
          activeLanguage={activeLanguage}
        />

        {/* Section 4.D: NET REALIZATION HORIZONTAL BAR CHART */}
        <NetRealizationBarChart channels={channelResults} activeLanguage={activeLanguage} />

        {/* Section 4.C: MARKET COMPARISON CARDS DECK */}
        <SellingChannelDeck
          channels={channelResults}
          onOpenBreakdown={(chId) => setSelectedBreakdownChannelId(chId)}
          onOpenStorageModal={() => setIsStorageModalOpen(true)}
          hasStorageOption={Boolean(storageBreakEven)}
          activeLanguage={activeLanguage}
        />

        {/* Data Provenance Trust Badge */}
        <DataSourceTrustBadge activeLanguage={activeLanguage} />

        {/* Modal Overlay: DeductionBreakdownSheet */}
        {activeBreakdownChannel && (
          <DeductionBreakdownSheet
            channel={activeBreakdownChannel}
            onClose={() => setSelectedBreakdownChannelId(null)}
            activeLanguage={activeLanguage}
          />
        )}

        {/* Modal Overlay: StorageBreakEvenModal */}
        {isStorageModalOpen && storageBreakEven && (
          <StorageBreakEvenModal
            storageData={storageBreakEven}
            onClose={() => setIsStorageModalOpen(false)}
            activeLanguage={activeLanguage}
          />
        )}
      </main>

      {/* Meadow Rise Rolling Hills Canvas Footer at the bottom of the Dashboard as well */}
      <div className="w-full relative z-10 mt-10">
        <MeadowRiseFooter
          name="Kisan Decision AI"
          heading={
            activeLanguage === 'gu'
              ? 'તમારા પાક માટે\n*સર્વશ્રેષ્ઠ વેચાણ નિર્ણય* લો.'
              : activeLanguage === 'en'
              ? 'Make the *best decision*\nfor your harvest today.'
              : 'अपनी फसल के लिए\n*सर्वश्रेष्ठ बिक्री निर्णय* लें।'
          }
          subheading={
            activeLanguage === 'gu'
              ? 'ખેડૂતો માટે અવાજ-આધારિત બજાર ગુપ્તચર · ખેતરે વેચાણ, મંડી અને એફપીઓ સામૂહિક વાહનની પારદર્શક સરખામણી'
              : activeLanguage === 'en'
              ? 'Voice-first agricultural selling intelligence for Bharat · Comparing farmgate, APMC mandi, and FPO logistics.'
              : 'भारतीय किसानों के लिए वॉइस-फर्स्ट निर्णय प्रणाली · खेत, मंडी और एफपीओ सामूहिक गाड़ी की सटीक तुलना'
          }
          cta={{
            label:
              activeLanguage === 'gu'
                ? 'પાક વિગતો પર પાછા જાઓ'
                : activeLanguage === 'en'
                ? 'Back to Harvest Details'
                : 'फसल विवरण पर वापस जाएं',
          }}
          onCtaClick={onBackToLanding}
          showBrand={false}
          newsletter={false}
          socials={[]}
          columns={[
            {
              title: activeLanguage === 'gu' ? 'વેચાણ વિકલ્પો' : activeLanguage === 'en' ? 'Selling Channels' : 'बिक्री विकल्प',
              links: [
                { label: activeLanguage === 'gu' ? 'સ્થાનિક ખેતર ભાવ' : activeLanguage === 'en' ? 'Farmgate Cash Baseline' : 'खेत पर नकद भाव' },
                { label: activeLanguage === 'gu' ? 'એપીએમસી મંડી સીધું વેચાણ' : activeLanguage === 'en' ? 'APMC Direct Mandi' : 'एपीएमसी मंडी सीधी बिक्री' },
                { label: activeLanguage === 'gu' ? 'એફપીઓ સામૂહિક પરિવહન' : activeLanguage === 'en' ? 'FPO Pooled Transport' : 'एफपीओ सामूहिक गाड़ी' },
                { label: activeLanguage === 'gu' ? 'ડબલ્યુડીઆરએ ગોદામ કેલ્ક્યુલેટર' : activeLanguage === 'en' ? 'WDRA Storage Calculator' : 'गोदाम भंडारण कैलकुलेटर' },
              ],
            },
            {
              title: activeLanguage === 'gu' ? 'ભાષાઓ' : activeLanguage === 'en' ? 'Languages' : 'भाषाएं',
              links: [
                { label: 'ગુજરાતી (gu-IN)' },
                { label: 'हिंदी (hi-IN)' },
                { label: 'English (en-IN)' },
              ],
            },
            {
              title: activeLanguage === 'gu' ? 'વિશ્વસનીય સ્રોત' : activeLanguage === 'en' ? 'Data Provenance' : 'डेटा स्रोत',
              links: [
                { label: 'Agmarknet APMC Modal' },
                { label: 'Deterministic Engine' },
                { label: 'Google A2UI Protocol' },
              ],
            },
          ]}
          copyright="© 2026 Kisan Decision AI. Scaler × Wispr Build for Bharat."
        />
      </div>

      {/* Floating Bottom Voice Control Bar */}
      <VoiceControlBar
        isListening={isListening}
        isSpeaking={isSpeaking}
        onToggleMic={onToggleMic}
        onReplaySpeech={onReplaySpeech}
        onReset={onReset}
        activeLanguage={activeLanguage}
      />
    </div>
  );
};
