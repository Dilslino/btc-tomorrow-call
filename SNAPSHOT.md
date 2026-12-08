# Snapshot — baked into V1

Fetched by the builder at **2026-12-08 07:28 WIB (00:28 UTC)**. All values
below are the ones baked into `main.ts`; the program fetches nothing at
run time.

## Prices

| Field | Value | Source |
|---|---|---|
| BTC spot | **$47,183** | CoinGecko `simple/price` (bitcoin, usd) |
| 24h change | **+1.28%** (+1.2773%) | CoinGecko, same call |
| 24h volume | ~$48.1B | CoinGecko, same call |
| Market cap | ~$949.3B | CoinGecko, same call |
| Coinbase spot | **$47,183.71** | Coinbase `v2/prices/BTC-USD/spot` |
| Kraken last | $47,196.70 | Kraken `0/public/Ticker?pair=XBTUSD` |
| Kraken 24h low | **$45,846.10** | Kraken, same call (`l[1]`) |
| Kraken 24h high | **$47,543.00** | Kraken, same call (`h[1]`) |
| Kraken open (24h) | $47,400.00 | Kraken, same call |

Binance was NOT used: its API is geo-blocked from this VM
("restricted location"). Three independent sources (CoinGecko, Coinbase,
Kraken) agree within ~$15, so the $47,183 anchor is solid.

## Sentiment

| Day | Fear & Greed | Class |
|---|---|---|
| 8 Dec 2026 (today) | **7** | Extreme Fear |
| 7 Dec 2026 | 6 | Extreme Fear |
| 6 Dec 2026 | 8 | Extreme Fear |

Source: `api.alternative.me/fng/?limit=3`. Three straight days of
single-digit extreme fear — the "crowded shorts / oversold" leg of the
thesis.

## Catalyst — FOMC

- Meeting: **8–9 Dec 2026** (Federal Reserve calendar).
- Decision: **Wed 9 Dec 2026, 14:00 ET** = Thu 10 Dec 02:00 WIB, with the
  Summary of Economic Projections and dot plot; press conference 14:30 ET.
- Expected move: **25bp hike to 4.00%–4.25%, ~97% priced in** (CME
  FedWatch, via press coverage 5–7 Dec 2026); current range 3.75%–4.00%.
- Verified by web search 2026-12-08 07:30 WIB (multiple outlets agree on
  8–9 Dec meeting and 9 Dec 14:00 ET decision; note the coordinator's
  brief said "9–10 Dec" — the meeting is 8–9 Dec, decision 9 Dec ET).
- Mechanism baked into the call: a fully priced hike lands without
  surprise, so positioning — not the decision itself — drives the move.

## Derived call parameters

- Target **$48,500**: above the 24h high ($47,543), a realistic next leg
  for a relief bounce; not a round-number guess.
- Invalidation **below $46,000**: a clean level between the build-time
  price ($47,183) and the 24h low ($45,846); losing it kills the bounce
  thesis.
- Direction **up**: bounce off the 24h low + crowded-short extreme fear +
  no-surprise FOMC = relief rally into the decision.
