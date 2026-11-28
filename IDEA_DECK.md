# Kisan Decision AI — Investment Idea Deck

> **Scaler × Wispr Flow Hackathon — Round 2 Build Submission**  
> **Theme:** Build for the way India talks  
> **Participant:** Vaishali | Kisan Decision AI Team  
> **Submission Date:** November 2026  

---

## Slide 1: Cover & Mission
### Kisan Decision AI (किसान निर्णय AI)
**Voice-First Agricultural Selling Intelligence for Indian Farmers**

> *"Don't just tell a farmer where the price is highest. Help them calculate where they actually take home more money."*

- **Product:** Zero-friction, 2-page voice portal (Landing Page + Comparison Dashboard)
- **Languages:** Gujarati (ગુજરાતી), Hindi (हिन्दी), Indian English
- **Input:** Natural multilingual voice query
- **Output:** Spoken audio recommendation + transparent financial net realization breakdown

---

## Slide 2: The Problem
### The "Gross Price" Illusion Traps 140M+ Indian Farmers
1. **Asymmetric Information at Farmgate:**
   - Smallholders sell directly to village traders at depressed rates because travel to APMC mandis is a financial gamble.
2. **The Deceptive Nominal Price:**
   - A distant APMC might quote ₹2,820/qtl vs. a local trader's ₹2,550/qtl. But after dedicated transport (₹250/qtl), mandi cess (1%), loading/unloading (₹50/qtl), and transit shrinkage, the farmer often earns *less* or risks liquidity delays.
3. **The Digital & Literacy Divide:**
   - Existing agri-apps are cluttered with complex dropdowns, charts, and English forms that fail 80% of marginal farmers with limited digital literacy.

---

## Slide 3: The Solution
### Zero-Complexity, Voice-First Net Realization Engine
- **Voice In, Voice Out:** The farmer simply taps the mic and speaks naturally in Hindi, Gujarati, or mixed dialect:  
  *"मेरे पास 6 क्विंटल भिंडी है, लोकल व्यापारी 2550 दे रहा है, कहां बेचूं?"*
- **Deterministic Math Engine:** No AI hallucinations. LLM extracts parameters; audited deterministic algorithms deduct real freight, APMC cess, and weighing fees.
- **Immediate Clarity:** Answers with exact rupee difference:  
  *"Navsari APMC Mandi will earn you +₹1,285 more net profit than your local trader."*
- **Actionable 2-Page Design:** A distraction-free homepage and a high-clarity comparison dashboard with zero unnecessary menus.

---

## Slide 4: Addressable Market (TAM / SAM / SOM)
- **Total Addressable Market (TAM):**  
  - 146 Million operational farm holdings in India.
  - $370 Billion annual agricultural output value.
- **Serviceable Addressable Market (SAM):**  
  - 82 Million small and marginal farmers with 4G smartphones producing commercial perishables and cash crops.
- **Serviceable Obtainable Market (SOM - Years 1-2):**  
  - 4.2 Million farmers across the South Gujarat & Western Maharashtra horticulture corridor (Surat, Navsari, Valsad, Bardoli, Nashik) producing Okra, Banana, Tomato, and Vegetables.

---

## Slide 5: Core Product Flow & Working Features
```
[ Farmer Voice Input ] 
       │ (Gujarati / Hindi / English)
       ▼
[ Sarvam Saaras v2 STT ] ──── fallback ───► [ OpenAI gpt-transcribe ]
       │
       ▼
[ Intent & Harvest Extraction ] (Crop, Quantity, Farmgate Offer, Liquidity Deadline)
       │
       ▼
[ Deterministic Math Engine ]
  ├── Local Trader Net = Qty × Local Offer (Zero Transport)
  ├── Surat APMC Net   = Qty × Mandi Price - Freight - Cess - Loading
  └── Navsari APMC Net = Qty × Mandi Price - Freight - Cess - Loading
       │
       ▼
[ Voice Recommendation Generation ] (Sarvam Bulbul v3 TTS)
       │
       ▼
[ Clean UI Modal + 3-Market Comparison Dashboard ]
  ├── Local Trader: ₹15,300
  ├── Surat APMC:   ₹15,153
  └── Navsari APMC: ₹16,585 (★ Recommended: +₹1,285 Extra Profit)
```

---

## Slide 6: Technology Architecture & Downstream Dependencies
| Layer | Provider / Technology | Fallback / Resilience |
| :--- | :--- | :--- |
| **Speech-to-Text (STT)** | **Sarvam AI Saaras v2** | OpenAI `gpt-transcribe` / Web Speech API |
| **Text-to-Speech (TTS)** | **Sarvam AI Bulbul v3** (`priya` Indic voice) | High-fidelity Web Speech Synthesis |
| **Live Mandi Prices** | **Govt. of India data.gov.in AGMARKNET API** | In-Memory Last-Known-Good Cache |
| **Weather Intelligence** | **Open-Meteo Standardized API** | Agricultural advisory circuit breaker |
| **Math & Decision** | **TypeScript Deterministic Engine** | ISO/NABCONS post-harvest formulas |
| **Containerization** | **Docker & Docker Compose** | Multi-stage Node 20 production image |

---

## Slide 7: Business Model & Monetization
1. **FPO / Cooperative SaaS Subscription:**  
   - Cooperative pooling module: FPOs subscribe at ₹1,999/month to coordinate shared logistics routes for member farmers, saving up to 60% on freight.
2. **Input & Agri-Finance Lead Marketplace:**  
   - Integrated WDRA warehouse pledge financing and Kisan Credit Card (KCC) recommendations monetize via non-intrusive partner referral fees.
3. **Mandi Buyer Transparency Portal:**  
   - Verified APMC commission agents pay a fee to broadcast real-time procurement requirements to participating farmer clusters.

---

## Slide 8: Go-To-Market Strategy (GTM)
- **Phase 1: Hyper-Local Ground Penetration (Months 1–6):**  
  - Target 50,000 farmers in Surat and Navsari districts through WhatsApp voice bot integration and Krishi Vigyan Kendras (KVKs).
- **Phase 2: FPO Aggregator Integration (Months 7–12):**  
  - Partner with 120+ Farmer Producer Organizations in Gujarat and Maharashtra. Embed Kisan Decision AI as the default dispatch advisory tool.
- **Phase 3: National Agri-Ecosystem Expansion (Year 2):**  
  - Scale across 11 Indic languages and integrate with e-NAM (National Agriculture Market) portals.

---

## Slide 9: Competitive Advantages & Defensibility
- **Genuinely Voice-First:** Built from day one for Indian oral tradition—no multi-level menus or confusing graphs.
- **No Hallucination Guarantee:** Math is 100% deterministic code; AI is restricted to language comprehension and natural speech.
- **Real Net-Realization Focus:** Unlike Agmarknet apps that only display raw modal rates, Kisan Decision AI computes the *actual cash pocketed* after fuel, freight, and deductions.
- **Sub-Second Response Time:** Edge-cached mandi feeds and low-latency Indic speech engines ensure responsive performance even on 3G/rural networks.

---

## Slide 10: Conclusion & Hackathon Submission
- **Repository:** Fully containerized on Docker Compose (`docker compose up` starts with zero setup).
- **Tested & Verified:** 100% passing tests across all 6 core API endpoints and responsive UI views.
- **Live Demo Link:** `http://localhost:3000` (Landing Page) & `http://localhost:3000/dashboard` (Comparison Dashboard).
- **Core Vision:** Empowering India's hardworking kisans with the clarity to turn their sweat into maximum profit.
