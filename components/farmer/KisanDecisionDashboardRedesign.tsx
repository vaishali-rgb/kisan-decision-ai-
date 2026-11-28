'use client';

import React from 'react';
import {
  Globe,
  Home,
  BarChart2,
  ChevronDown,
  Sprout,
} from 'lucide-react';
import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import { getLanguageByCode } from '@/lib/languages';
import { getCropImage } from '@/lib/images';
import { MyHarvestSection } from './dashboard/MyHarvestSection';
import { MarketComparisonGrid } from './dashboard/MarketComparisonGrid';
import { RecommendationSection } from './dashboard/RecommendationSection';

interface KisanDecisionDashboardRedesignProps {
  surfaceState: A2UISurfaceState;
  farmerState?: FarmerHarvestState | null;
  onEditHarvest: () => void;
  onNavigateTab: (tab: string) => void;
  onOpenLanguageModal: () => void;
  speechLang?: string;
  activeLanguage?: string;
  activeTab?: string;
}

export const KisanDecisionDashboardRedesign: React.FC<KisanDecisionDashboardRedesignProps> = ({
  surfaceState,
  farmerState,
  onEditHarvest,
  onNavigateTab,
  onOpenLanguageModal,
  speechLang,
  activeLanguage,
}) => {
  const effectiveLang = activeLanguage || speechLang || 'hi-IN';
  const effectiveFarmerState = farmerState || surfaceState.farmerState;
  const { channelResults } = surfaceState;
  const currentLang = getLanguageByCode(effectiveLang);
  const langCode = effectiveLang.startsWith('gu') ? 'gu' : effectiveLang.startsWith('en') ? 'en' : 'hi';

  const quantity = effectiveFarmerState?.quantityQuintals || 6;
  const localOffer = effectiveFarmerState?.localOfferPerQuintal || 2550;
  const localNet = quantity * localOffer;

  const suratChannel = channelResults?.find((c) =>
    c.channelName.toLowerCase().includes('surat')
  ) || channelResults?.[1];

  const navsariChannel = channelResults?.find(
    (c) => c.status === 'RECOMMENDED' || c.channelName.toLowerCase().includes('navsari')
  ) || channelResults?.[2] || channelResults?.[1];

  const suratPrice = suratChannel?.grossMandiRate || 2580;
  const suratTransport = suratChannel?.transportCostTotal || 250;
  const suratOther = (suratChannel?.mandiCessTotal || 50) + (suratChannel?.loadingUnloadingTotal || 50);
  const suratNet = suratChannel?.netRealization || (quantity * suratPrice - suratTransport - suratOther);

  const navsariPrice = navsariChannel?.grossMandiRate || 2820;
  const navsariTransport = navsariChannel?.transportCostTotal || 250;
  const navsariOther = (navsariChannel?.mandiCessTotal || 50) + (navsariChannel?.loadingUnloadingTotal || 50);
  const navsariNet = navsariChannel?.netRealization || (quantity * navsariPrice - navsariTransport - navsariOther);

  const extraVsLocal = navsariNet - localNet > 0 ? navsariNet - localNet : 1170;

  const cropName =
    langCode === 'gu'
      ? effectiveFarmerState?.cropNameGu || 'ભીંડી'
      : langCode === 'hi'
      ? effectiveFarmerState?.cropNameHi || 'भिंडी'
      : effectiveFarmerState?.cropName || 'Bhindi';

  const t = {
    brandName: 'Kisan Decision AI',
    home: langCode === 'gu' ? 'હોમ' : langCode === 'hi' ? 'होम' : 'Home',
    dashboard: langCode === 'gu' ? 'ડેશબોર્ડ' : langCode === 'hi' ? 'डैशबोर्ड' : 'Dashboard',
    greeting: langCode === 'gu' ? 'નમસ્તે, કિસાન!' : langCode === 'hi' ? 'नमस्ते, किसान!' : 'Namaste, Kisan!',
    subtitle:
      langCode === 'gu'
        ? 'આ રહ્યો તમારી પાક અને આજના બજાર ભાવોનો હિસાબ.'
        : langCode === 'hi'
        ? 'यह रहा आपकी फसल और आज के मंडी भावों का हिसाब।'
        : "Here is your harvest and today's market comparison.",
    myHarvest: langCode === 'gu' ? 'મારી પાક (My Harvest)' : langCode === 'hi' ? 'मेरी फसल (My Harvest)' : 'My Harvest',
    quantity: langCode === 'gu' ? 'જથ્થો (Quantity)' : langCode === 'hi' ? 'मात्रा (Quantity)' : 'Quantity',
    harvestDate: langCode === 'gu' ? 'લણણી તારીખ' : langCode === 'hi' ? 'कटाई तारीख' : 'Harvest Date',
    location: langCode === 'gu' ? 'સ્થાન' : langCode === 'hi' ? 'स्थान' : 'Location',
    editDetails: langCode === 'gu' ? 'વિગત બદલો' : langCode === 'hi' ? 'विवरण बदलें' : 'Edit Details',
    comparisonHeading:
      langCode === 'gu'
        ? 'મંડી ભાવ સરખામણી (Market Price Comparison)'
        : langCode === 'hi'
        ? 'मंडी भाव तुलना (Market Price Comparison)'
        : 'Market Price Comparison',
    comparisonSub:
      langCode === 'gu'
        ? 'ભાડું અને અન્ય ખર્ચ બાદ કરીને અંદાજિત ચોખ્ખી કમાણી'
        : langCode === 'hi'
        ? 'गाड़ी भाड़ा और अन्य खर्चे काटकर अनुमानित शुद्ध कमाई'
        : 'Estimated net earnings after transport and other costs',
    localTrader: langCode === 'gu' ? 'સ્થાનિક વેપારી (ખેત પર)' : langCode === 'hi' ? 'Local Trader' : 'Local Trader',
    suratMandi: langCode === 'gu' ? 'સુરત એપીએમસી મંડી' : langCode === 'hi' ? 'Surat APMC Mandi' : 'Surat APMC Mandi',
    navsariMandi: langCode === 'gu' ? 'નવસારી એપીએમસી મંડી' : langCode === 'hi' ? 'Navsari APMC Mandi' : 'Navsari APMC Mandi',
    pricePerQtl: langCode === 'gu' ? 'ભાવ / ક્વિન્ટલ' : langCode === 'hi' ? 'Price / Quintal' : 'Price / Quintal',
    transportCost: langCode === 'gu' ? 'વાહન ભાડું' : langCode === 'hi' ? 'Transport Cost' : 'Transport Cost',
    otherCosts: langCode === 'gu' ? 'અન્ય ખર્ચ' : langCode === 'hi' ? 'Other Costs' : 'Other Costs',
    netEarnings: langCode === 'gu' ? 'ચોખ્ખી કમાણી' : langCode === 'hi' ? 'Net Earnings' : 'Net Earnings',
    recommended: langCode === 'gu' ? '★ શ્રેષ્ઠ ભલામણ' : langCode === 'hi' ? '★ Recommended' : '★ Recommended',
    ourRecommendation: langCode === 'gu' ? 'અમારી ભલામણ' : langCode === 'hi' ? 'OUR RECOMMENDATION' : 'Our Recommendation',
    estimatedNetLabel: langCode === 'gu' ? 'અંદાજિત ચોખ્ખી કમાણી' : langCode === 'hi' ? 'Estimated Net Earnings' : 'Estimated Net Earnings',
    moreThanLocal: (amt: number) =>
      langCode === 'gu'
        ? `સ્થાનિક વેપારી કરતાં ₹${amt.toLocaleString('en-IN')} વધુ`
        : langCode === 'hi'
        ? `लोकल व्यापारी से ₹${amt.toLocaleString('en-IN')} अधिक`
        : `₹${amt.toLocaleString('en-IN')} more than Local Trader`,
    recommendationReason:
      langCode === 'gu'
        ? 'મંડીમાં ઊંચો ભાવ હોવાના કારણે અહીં વેચવું સૌથી ફાયદાકારક છે.'
        : langCode === 'hi'
        ? 'मंडी में ऊंचा भाव होने के कारण यहां बेचना सबसे अधिक फायदेमंद है।'
        : 'Recommended because the market price is higher here.',
    disclaimer:
      langCode === 'gu'
        ? 'ભાવો માત્ર સંદર્ભ માટે છે. કૃપા કરીને વેચતા પહેલા મંડી સાથે ચકાસો.'
        : langCode === 'hi'
        ? 'भाव केवल संदर्भ के लिए हैं। कृपया बेचने से पहले मंडी से पुष्टि करें।'
        : 'Prices are for reference only. Please verify with the mandi before selling.',
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] text-[#1F2923] flex flex-col font-sans selection:bg-[#E2EFE7] relative select-none">
      {/* Top Navigation Bar */}
      <header className="w-full bg-[#FAF9F5]/95 backdrop-blur-xs border-b border-[#E5E7EB] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div onClick={() => onNavigateTab('home')} className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-8 h-8 flex items-center justify-center text-[#2D6A4F]">
              <Sprout className="w-6 h-6 text-[#2D6A4F] stroke-[2.2]" />
            </div>
            <span className="font-extrabold text-base sm:text-lg text-[#1E4630] tracking-tight">
              {t.brandName}
            </span>
          </div>

          <nav className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigateTab('home')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2923] hover:text-[#2D6A4F] transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4 text-[#4B5563]" />
              <span>{t.home}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('dashboard')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-[#E4EFE7] text-[#1F2923] cursor-pointer"
            >
              <BarChart2 className="w-4 h-4 text-[#2D6A4F]" />
              <span>{t.dashboard}</span>
            </button>

            <button
              type="button"
              onClick={onOpenLanguageModal}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2923] hover:bg-[#EBECE7] rounded-lg transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#4B5563]" />
              <span>{currentLang?.nativeName || 'हिन्दी'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#4B5563]" />
            </button>
          </nav>
        </div>
      </header>

      {/* Landscape Background & Main Content */}
      <div className="relative w-full">
        <div
          className="absolute top-0 left-0 right-0 h-64 sm:h-76 pointer-events-none opacity-80 bg-no-repeat bg-right-top sm:bg-[right_15%_top_20%] bg-cover"
          style={{
            backgroundImage: "url('/dashboard-tree-bg.jpg')",
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 45%, rgba(0,0,0,0.15) 85%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 45%, rgba(0,0,0,0.15) 85%, transparent 100%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-3 z-10">
          {/* Greeting Section (No Weather Logo) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl">👋</span>
                <h1 className="text-2xl sm:text-3xl font-black text-[#1E4630] tracking-tight">
                  {t.greeting}
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1">
                {t.subtitle}
              </p>
            </div>
          </div>

          {/* Subcomponents */}
          <MyHarvestSection
            cropName={cropName}
            quantity={quantity}
            cropImage={getCropImage(effectiveFarmerState?.cropKey)}
            onEditHarvest={onEditHarvest}
            t={t}
          />

          <MarketComparisonGrid
            localOffer={localOffer}
            localNet={localNet}
            suratPrice={suratPrice}
            suratTransport={suratTransport}
            suratOther={suratOther}
            suratNet={suratNet}
            navsariPrice={navsariPrice}
            navsariTransport={navsariTransport}
            navsariOther={navsariOther}
            navsariNet={navsariNet}
            t={t}
          />

          <RecommendationSection
            navsariMandiName={t.navsariMandi}
            navsariNet={navsariNet}
            extraVsLocal={extraVsLocal}
            t={t}
          />
        </div>
      </div>
    </div>
  );
};
