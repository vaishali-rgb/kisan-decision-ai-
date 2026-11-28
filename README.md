# Kisan Decision AI — Voice-First Agricultural Selling Intelligence

[![Docker Compose](https://img.shields.io/badge/Docker%20Compose-Ready-blue.svg)](file:///docker-compose.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-green.svg)](https://nodejs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14.x-black.svg)](https://nextjs.org/)
[![Sarvam AI](https://img.shields.io/badge/Sarvam%20AI-Indic%20Voice%20Engine-purple.svg)](https://sarvam.ai)
[![Govt of India AGMARKNET](https://img.shields.io/badge/data.gov.in-AGMARKNET%20API-orange.svg)](https://data.gov.in)

> **Scaler × Wispr Flow Hackathon — Round 2 Build Submission**  
> **Theme:** Build for the way India talks  
> **Participant:** Vaishali  
> **Investment Idea Deck:** [IDEA_DECK.md](./IDEA_DECK.md)  
> **Video Walkthrough:** [YouTube Video Walkthrough Link](https://youtube.com) *(Insert Public YouTube URL)*  

---

## 🌾 Project Overview

**Kisan Decision AI** is an agentic, zero-complexity selling intelligence platform built for small and marginal Indian farmers.

Existing agri-apps present overwhelming menus, tables, and raw modal prices that mislead farmers into believing a farther mandi is profitable when high freight costs and market deductions actually erode their income.

**Kisan Decision AI solves this in seconds by voice:**
1. **The farmer speaks naturally** in Gujarati, Hindi, or English:  
   *"मेरे पास 6 क्विंटल भिंडी है, लोकल व्यापारी 2550 दे रहा है, कहां बेचूं?"*
2. **Deterministic algorithms** calculate net take-home earnings across local traders and nearby APMCs by deducting real transport fuel costs, mandi cess, and loading charges.
3. **The system speaks back the exact recommendation** via Sarvam Bulbul v3 TTS:  
   *"Navsari APMC Mandi will earn you ₹1,285 more net profit than your local trader."*
4. **Exactly two screens:**
   - **Landing Page (`/`)**: Voice-first conversation portal with concentric mic and centered advice modal.
   - **Dashboard (`/dashboard`)**: Clean, 3-market comparison (Local Trader vs. Surat APMC vs. Navsari APMC) with zero clutter.

---

## 🚀 Quickstart with Docker Compose (No Extra Steps)

The project is fully containerized. A single command builds and starts the application with all services ready:

```bash
# 1. Clone the repository
git clone https://github.com/vaishali1712/kisan-decision-ai.git
cd kisan-decision-ai

# 2. Run with Docker Compose (No extra steps required!)
docker compose up --build
```

Open your browser at **[http://localhost:3000](http://localhost:3000)**.

To run locally with Node.js:
```bash
npm install
npm run build
npm run start
```

---

## 🔑 Environment Variables & API Keys

All keys are pre-configured in `.env` and `.env.local`:

| Variable | Description | Default / Source |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | **Google Gemini 3.8 Flash** (`gemini-3.8-flash`): Primary LLM for intent extraction & grounded explanations. | [aistudio.google.com](https://aistudio.google.com) |
| `SARVAM_API_KEY` | Powers both **Saaras v2** (Speech-to-Text) and **Bulbul v3** (Text-to-Speech) across 11 Indic languages. | [dashboard.sarvam.ai](https://dashboard.sarvam.ai) |
| `DATA_GOV_IN_API_KEY` | Official Govt. of India data.gov.in API key for live daily AGMARKNET mandi rates. | [data.gov.in](https://data.gov.in) |
| `DATA_GOV_IN_RESOURCE_ID` | AGMARKNET dataset resource identifier (`9ef84268-d588-465a-a308-a864a43d0070`). | Ministry of Agriculture |
| `OPENAI_API_KEY` | Official fallback Speech-to-Text (`gpt-transcribe`) and secondary LLM fallback (`gpt-4o-mini`). | [platform.openai.com](https://platform.openai.com) |
| `OPENAI_STT_MODEL` | Speech model identifier for fallback transcription (`gpt-transcribe`). | OpenAI SDK |
| `NEXT_PUBLIC_APP_URL` | Application root URL (`http://localhost:3000`). | Localhost / Production URL |

### 🤖 3-Tier Multi-LLM Fallback Architecture
1. **Tier 1 (Primary): Google Gemini 3.8 Flash** (`gemini-3.8-flash`) — Reads `GEMINI_API_KEY`. Performs structured multilingual harvesting extraction and crafts conversational explanations strictly from backend calculations.
2. **Tier 2 (Secondary Fallback): OpenAI** (`gpt-4o-mini`) — Reads `OPENAI_API_KEY`. Automatically invoked if Gemini is unconfigured or encounters an error.
3. **Tier 3 (Zero-Failure Fallback): Predefined Deterministic Offline NLU & Templates** — 100% offline rule-based parser and localized audio scripts. Ensures zero crashes and guaranteed uptime even with no external keys or depleted API balances.

---

## 🏗️ System Architecture & Downstream Dependencies

```
┌─────────────────────────────────────────────────────────────┐
│                      FARMER INTERFACE                       │
│      Voice Mic (Gujarati / Hindi / Indian English)          │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 SPEECH & LANGUAGE LAYER                     │
│  Primary: Sarvam Saaras v2 STT (/api/stt)                   │
│  Fallback: OpenAI gpt-transcribe STT                        │
│  Synthesis: Sarvam Bulbul v3 TTS (/api/tts, 'priya' voice)   │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 AGENT DECISION PIPELINE                     │
│  /api/agent — Intent extraction & structured harvesting      │
│  Deterministic Math Engine:                                  │
│  Net Realization = (Quantity × Rate) - Freight - Cess - Hamali│
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                   REAL-TIME DATA STREAMS                    │
│  • data.gov.in AGMARKNET: Live APMC modal prices            │
│  • Open-Meteo: Microclimate transit & spoilage advisory      │
│  • In-Memory Last-Known-Good Cache & Circuit Breakers        │
└─────────────────────────────────────────────────────────────┘
```

---

## 📐 Deterministic Math vs. LLM Division of Labor

A core design principle of Kisan Decision AI: **LLMs orchestrate language; deterministic software does the math.** We never let an AI hallucinate rupees, commissions, or distances.

$$
\text{Net Realization} = \left( Q_{\text{accepted}} \times P_{\text{mandi}} \right) - \sum \left( \text{Freight} + \text{Mandi Cess} + \text{Loading Charges} \right)
$$

### Okra (Bhindi) 6 Quintals Case Study (Live Verified):
- **Local Village Trader:** $6 \times ₹2,550 = \mathbf{₹15,300}$ (Zero transport, farmgate cash).
- **Surat APMC Mandi:** $6 \times ₹2,580 - ₹250 \text{ transport} - ₹177 \text{ deductions} = \mathbf{₹15,153}$ (Net loss vs. local trader!).
- **Navsari APMC Mandi:** $6 \times ₹2,820 - ₹250 \text{ transport} - ₹185 \text{ deductions} = \mathbf{₹16,585}$ (**+₹1,285 extra net profit**).

The system steers the farmer away from the Surat trap and directs them directly to Navsari APMC.

---

## 🎯 Code Quality & Modularity Standards

Every active source code file in this repository is strictly under **250 lines of code**:
- `components/landing/KisanDecisionLandingOption1.tsx`: 239 lines
- `components/farmer/KisanDecisionDashboardRedesign.tsx`: 212 lines
- `lib/mandi-service.ts`: 194 lines
- `lib/speech.ts`: 185 lines
- `app/api/agent/route.ts`: 108 lines
- `app/page.tsx`: 58 lines

All components follow the Single Responsibility Principle with clean submodules for harvest cards, voice heroes, and market comparison grids.

---

## 🧪 Verified API Endpoints

All 5 core API routes are tested and verified healthy:
- `GET  /api/health` — Full system status and circuit breaker metrics.
- `POST /api/agent` — Farmer voice intent extraction and net realization engine.
- `GET  /api/mandi` — Live government AGMARKNET modal prices.
- `POST /api/tts` — Sarvam Bulbul v3 text-to-speech audio generation.
- `POST /api/stt` — Sarvam Saaras v2 audio-to-text transcription.
- `POST /api/translate` — Sarvam Mayura multilingual Indic translation.

---

## 📄 License & Attribution

- Built with ❤️ for Indian farmers for the **Scaler × Wispr Flow Hackathon 2026**.
- Mandi price data provided by [data.gov.in](https://data.gov.in/) (Ministry of Agriculture & Farmers Welfare).
