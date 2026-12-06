# Libur Indonesia API

Indonesian public holidays (libur nasional) and joint leave days (cuti bersama),
sold per call on vAPI Call via x402.

- Paid endpoint: `GET /holidays?year=2027` or `GET /holidays?date=2027-03-10`
- Price: $0.001 USDC on Base (x402 v2, exact scheme)
- payTo: the cream agent wallet `0x15261BdE371B8C9B1b6B621D5262EE56ee26ec36`
- Free: `GET /` and `GET /openapi.json`

## Data coverage

- **2020–2027: official** — national holidays from the SKB 3 Menteri decree of
  each year (joint leave included for 2026–2027). Responses carry
  `"official": true` and the decree numbers in `source`.
- **2028–2030: calculated estimates** — no decree exists yet. Fixed dates are
  exact; Easter uses the Gregorian computus; Islamic dates use the tabular
  Hijri calendar and may shift by one day once the government issues the SKB;
  Imlek/Nyepi/Waisak come from published calendar tables. Responses carry
  `"official": false`. No joint leave (that is set only by decree).
- **Any other year (1900–2200)** is generated on the fly with the same
  estimator, so a year query never returns empty.

Run locally: `npm i && node server.mjs` (port 4242), then
`vapi check http://localhost:4242/holidays?year=2027`.
