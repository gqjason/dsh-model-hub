![Stellar Model Hub live UI: Gemini brand marks, a seven-day token chart, and per-model token totals and costs](preview-details.png)

**Stellar Model Hub** replaces the composer model dropdown with a unified popover combining provider browsing, instant model search, a 5-stop particle-glow reasoning effort slider, a live usage & cost chart, and multi-provider quota tracking.

### Highlights

- **Two-Pane Picker & Instant Apply**: Browse providers on the left, search models by name or ID in the middle, and apply model or effort changes immediately—switching providers in the rail only previews until you click a model.
- **Provider-First Live Pricing & Price Editor**: Shows per-1M-token rates (`In` / `Hit` / `Out`) under each model—with DeepSeek weekday peak/off-peak tiers on two lines—resolved in order of custom per-provider override, provider quote, official model reference, and built-in fallback. Header buttons provide instant **CNY / USD** currency conversion, **ZH / EN** switching, and an inline **Price Editor**.
- **Particle-Glow 5-Stop Reasoning Slider**: Smoothly animated particle track across `Low / Medium / High / Max / Ultra` with real-time stop-color transitions while dragging and snap-back to supported efforts; extra declared options such as `Off` appear separately.
- **Stacked Token & Cost Chart (Top Right)**:
  - Smooth segmented switches for **Today / 7D / 30D** and **Token / Cost**;
  - Left Y-axis, horizontal gridlines, and bottom X-axis with 3-part stacked bars (**Input (miss)**, **Input (cached)**, **Output**);
  - Interactive hover card showing exact period totals, 3-part breakdown, and complementary cost/token readout.
- **Live Quota, Reset Time & Theme Parity (Bottom Right)**: Displays 5h / weekly / monthly quota bars, next reset timestamps inline with quota labels, credits, and normal/bonus balances with background prefetching and caching, fully aligned with DSH light and dark theme tokens.

- **Per-Model Details & Brand Logos**: Switch the lower-right panel from Quota to Details to see token totals and costs for the selected provider and time range, sorted by token usage. The picker displays logos for 41 model makers.

### Pre-Integrated Quota & Pricing Sources

- **Direct & Subscription Providers**: DeepSeek, OpenAI Codex, OpenCode Go, Google Antigravity (Gemini), WorkBuddy, Anthropic, Kimi Coding, Moonshot, MiniMax, Z.AI, Qwen Token Plan, SiliconFlow, StepFun, OpenRouter, xAI, GitHub Copilot, TokenDance, CommandCode, and Channel Pack.
- **Custom Routes & Relays**: Automatically matches official domains via `baseURL`, probes Sub2API / New API / One API / VoAPI relay endpoints, and falls back to installed billing/usage-stats plugins when available.

### Usage & Safe Restore

- Click the composer model trigger to open; model and effort changes take effect immediately, and clicking outside or pressing `Esc` closes the popover.
- Disabling the plugin cleanly restores the original DSH model picker and its add-ons.
