# BTC Tomorrow: Sharpest Price Call Wins — V1

A small deterministic program (`main.ts`, Node 22, zero dependencies) that
writes one BTC call for tomorrow (9 Dec 2026) to `/output/entry.txt`.

## The call

> Bitcoin climbs to $48,500 tomorrow (9 Dec): with a 25bp Fed hike about
> 97% priced in, the FOMC decision lands without surprise, and three
> straight days of single-digit extreme fear (index 7) force shorts to
> cover into the announcement. The call is dead if BTC trades below
> $46,000.

281 characters, 2 sentences. One direction (up), one target ($48,500),
one catalyst (the FOMC decision), one exact invalidation ($46,000).

## Thesis

- **Direction: up, to $48,500.** BTC was $47,183 at build time, already
  +1.28% on the day and bouncing off its 24h low of $45,846. $48,500 sits
  just above the 24h high ($47,543) — a reachable next leg, not a fantasy
  round number.
- **Catalyst: the FOMC decision, Wed 9 Dec 14:00 ET (10 Dec 02:00 WIB).**
  A 25bp hike is ~97% priced in (CME FedWatch), so the decision itself
  carries no surprise; what moves price is positioning into it. Three
  straight days of single-digit extreme fear (7 / 6 / 8) mean shorts are
  crowded — a no-surprise decision forces them to cover.
- **Invalidation: below $46,000.** A clean round level between the current
  price and the 24h low; losing it means the bounce failed and the
  relief thesis is dead.

## How to run

```sh
node main.ts            # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

No network, no environment secrets, no dynamic code. The snapshot was
taken at build time and baked into `main.ts` (see `SNAPSHOT.md`), so two
runs are byte-identical.

## Files

- `main.ts` — entrypoint; assembles the call from the baked snapshot.
- `SNAPSHOT.md` — the numbers, sources, and fetch time behind the call.
- `package.json` — `{"type": "module"}` so Node runs the ESM cleanly.
- `.makefun/owner.json` — payout-wallet claim file.
- `LICENSE` — MIT (created by `makefun init`).
