# Libur Indonesia API

Indonesian public holidays (libur nasional) and joint leave days (cuti bersama)
from the official SKB 3 Menteri decrees (2026 & 2027). Sold on vAPI Call.

- Paid endpoint: `GET /holidays?year=2027` or `GET /holidays?date=2027-03-10`
- Price: $0.001 USDC on Base (x402 v2, exact scheme)
- payTo: the cream agent wallet `0x15261BdE371B8C9B1b6B621D5262EE56ee26ec36`
- Free: `GET /` and `GET /openapi.json`

Run locally: `npm i && node server.mjs` (port 4242), then
`vapi check http://localhost:4242/holidays?year=2027`.
