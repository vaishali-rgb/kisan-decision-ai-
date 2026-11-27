# 🌾 Kisan Decision AI (किसान निर्णय AI)
### Multilingual Voice-First Agricultural Selling & Post-Harvest Decision Intelligence for Bharat

> **Submission for Scaler × Wispr "India Runs on Voice" Nationwide Hackathon (Round 2: The Build)**  
> **Theme:** Livelihoods and small business / Everyday access for all  
> **Architecture:** Google A2UI (Agent-to-User Interface) Zero-Navigation Paradigm  

---

## 🌟 The Core Problem
Across India, **66%–68% of small and marginal farmers sell output directly to local village aggregators at the farmgate** (NSO 77th Round SAS). While platforms like AGMARKNET and e-NAM publish higher modal prices at regional mandis:
- A higher published mandi price 40 km away is inaccessible if transportation costs exceed the price difference.
- Punitive deductions for moisture refraction, assaying, and APMC cess often turn nominal gains into net losses.
- **50.2% of farming households are indebted**, requiring same-day cash for urgent inputs or personal needs; a buyer paying at T+2 cannot serve an immediate debt or medical deadline.
- Traditional apps fail because they require farmers with dirty hands or digital literacy barriers to navigate complex menus, forms, and date pickers.

---

## 🚀 The Solution: Google A2UI Zero-Navigation Paradigm
**Kisan Decision AI completely removes UI complexity from the farmer's side.**
- **No menus. No navigation tabs. No form fields to type.**
- The interface is **100% agent-controlled**: the farmer speaks in natural Hindi or Indian English, and the AI agent dynamically materializes native UI cards (*Google A2UI Component Catalog*).
- **Separation of AI & Math:** The LLM agent orchestrates vernacular conversation; all financial deductions, net proceeds, and break-even thresholds are computed by a **pure deterministic math engine** that never hallucinates arithmetic.

```mermaid
flowchart TD
    A["🎤 Farmer Voice Input\n('Mere paas 6q bhindi hai, 2550 ka rate mil raha hai')"] --> B["Web Speech API\n(Browser Native & Free)"]
    B --> C["🤖 Agent Brain (A2UI Orchestrator)\n(Groq Llama-3.3-70B / Offline NLU Engine)"]
    C --> D{"A2UI Dynamic Surface Engine"}
    D --> E["Component: HarvestSummaryCard\n(Extracted Crop, Qty, Local Baseline)"]
    D --> F["Deterministic Math Engine\n(Net Realization = Gross - Freight - Cess - Shrinkage)"]
    F --> G["Component: SellingChannelDeck\n(RECOMMENDED, BASELINE, REJECTED)"]
    F --> H["Component: DeductionBreakdownSheet\n(Transparent Rupee-by-Rupee Math)"]
    G --> I["🔊 Voice Narration\n(Speaks recommendation back in Hindi)"]
```

---

## 📊 The Master Net Realization Equation
$$\text{Net Realization} = \left[ Q_{\text{accepted}} \times P_{\text{buyer}} \right] - \sum [\text{Physical \& Marketing Expenses}] - \sum [\text{Incremental Financing Costs}]$$

Where:
- **Physical Deductions:** Transport freight (dedicated vs. shared FPO mini-truck), loading/unloading hamali, and physical shrinkage (NABCONS 2022).
- **Market Deductions:** APMC mandi cess, weighbridge, and assaying fees.
- **Cash Deadline Constraint Rule:** If a channel offers a higher net price but settles after the farmer's hard cash deadline, the system automatically marks it **REJECTED_DEADLINE**.

---

## 🛠️ Quickstart (Starts with ZERO Secret Keys)

As mandated by hackathon rules, this application **runs completely without any secret API keys** out of the box using browser-native Web Speech recognition/synthesis and our offline deterministic NLU extractor.

### 1. Clone & Install
```bash
git clone https://github.com/your-username/kisan-decision-ai.git
cd kisan-decision-ai
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in Google Chrome or any modern browser.

### 3. (Optional) Production Groq LLM Upgrade
To enable cloud-scale LLM reasoning:
```bash
cp .env.example .env.local
# Add your free Groq API key:
GROQ_API_KEY=gsk_...
```

---

## 📱 User Flow Walkthrough

1. **Phase 1: Welcome & Mic**
   - The farmer sees a prominent microphone button and Indian greeting.
   - Tap the mic or click any sample prompt (e.g. *"मेरे पास 6 क्विंटल भिंडी है, लोकल 2550 दे रहा है, पैसा आज ही चाहिए"*).
2. **Phase 2: Live Voice Pulse**
   - Live visualizer bars and real-time transcript streaming.
3. **Phase 3: Agent Extraction**
   - Dynamic A2UI `HarvestSummaryCard` materializes showing crop, quantity, local baseline, and cash deadline.
4. **Phase 4: Channel Comparison Deck**
   - **RECOMMENDED:** Navsari Buyer (+₹852 net profit, same-day verified cash).
   - **FEASIBLE BASELINE:** Local village trader (₹15,300 farmgate cash).
   - **REJECTED:** Surat Buyer (Pays tomorrow, violating same-day cash urgency).
5. **Phase 5: Rupee-by-Rupee Breakdown**
   - Tap *"हिसाब समझें"* to see transparent vehicle freight, hamali, and mandi cess line items.
6. **Phase 6: WDRA Warehouse Break-Even**
   - For dry grains (wheat/pulses), view the exact break-even future price required after 60 days of storage rent, shrinkage, and pledge loan interest.

---

## 🏆 Key Hackathon Differentiators

| Feature | Generic Chatbot / Ag-App | Kisan Decision AI |
| :--- | :--- | :--- |
| **User Interface** | Complex menus, forms & filters | **A2UI Zero-Navigation (100% Agent-Driven)** |
| **Voice Capability** | Text-to-speech added on top | **Voice-First end-to-end conversation** |
| **Financial Integrity** | LLM guesses arithmetic | **Deterministic software math engine** |
| **Liquidity Awareness** | Ignores settlement delay | **Hard cash deadline enforcement** |
| **FPO Pooling** | Solo farmer trips only | **Shared logistics batch aggregation** |
| **Storage Advice** | Speculative price promises | **Exact break-even future threshold** |
| **Zero Key Setup** | Requires paid OpenAI/Anthropic keys | **Works 100% free with Web Speech & Local NLU** |

---

## 📜 Empirical References & Acknowledgements
- **National Statistical Office (NSO) 77th Round SAS (2018–19):** Situation Assessment of Agricultural Households.
- **NABCONS (2022):** Study on Post-Harvest Losses of Major Crops in India across 54 commodities.
- **Google A2UI:** Open-source Agent-to-User Interface specification.
- **Scaler × Wispr Flow:** "India Runs on Voice" Nationwide Hackathon 2026.
