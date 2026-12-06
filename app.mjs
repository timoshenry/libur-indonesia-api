// Libur Indonesia — Indonesian public holidays API for vAPI Call.
// One paid endpoint: GET /holidays  ($0.001 USDC on Base, x402 v2, exact scheme)
//   ?year=2027            -> all holidays of that year
//   ?date=2027-03-10      -> check a single date
//   ?year=2027&type=joint_leave / national  -> filter
// Payout (payTo) goes to the cream agent wallet. Pattern follows the official
// vAPI "List your API" minimal handler (Coinbase x402 facilitator).

import { Hono } from "hono";
import { cors } from "hono/cors";
import { YEARS, OFFICIAL_YEARS, holidaysForYear, findHoliday, sourceForYear, isOfficialYear, dayNames } from "./holidays.mjs";

const PAY_TO = "0x15261BdE371B8C9B1b6B621D5262EE56ee26ec36"; // cream agent wallet (Base)
const PRICE_ATOMIC = "1000"; // $0.001 USDC
const USDC_BASE = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const FACILITATOR = process.env.FACILITATOR_URL || "https://facilitator.payai.network";

const app = new Hono();
app.use("*", cors({ origin: "*", exposeHeaders: ["PAYMENT-REQUIRED", "PAYMENT-RESPONSE"] }));

function publicBase(c) {
  if (process.env.PUBLIC_BASE_URL) return process.env.PUBLIC_BASE_URL.replace(/\/$/, "");
  const url = new URL(c.req.url);
  return `${url.protocol}//${url.host}`;
}

function makeOffer(c) {
  return {
    x402Version: 2,
    error: "Payment required",
    resource: {
      url: `${publicBase(c)}/holidays`,
      description:
        "Indonesian public holidays (libur nasional) and joint leave days (cuti bersama). Official SKB 3 Menteri data for 2020-2027; calculated estimates (flagged official:false) for later years. Query by year or single date.",
      mimeType: "application/json",
      serviceName: "Libur Indonesia",
    },
    accepts: [
      {
        scheme: "exact",
        network: "eip155:8453",
        amount: PRICE_ATOMIC,
        asset: USDC_BASE,
        payTo: PAY_TO,
        maxTimeoutSeconds: 120,
        extra: { name: "USD Coin", version: "2" },
      },
    ],
  };
}

const paymentInfo = {
  scheme: "exact",
  network: "eip155:8453",
  amount: PRICE_ATOMIC,
  asset: USDC_BASE,
  payTo: PAY_TO,
  maxTimeoutSeconds: 120,
  extra: { name: "USD Coin", version: "2" },
};

app.get("/", (c) =>
  c.json({
    service: "Libur Indonesia",
    description:
      "Indonesian public holidays and joint leave days. Official SKB 3 Menteri data 2020-2027, calculated estimates for 2028-2030 and any other year on request. One paid endpoint: GET /holidays?year=2027 or ?date=2027-03-10 — $0.001 USDC on Base via x402.",
    years: YEARS,
    official_years: OFFICIAL_YEARS,
    endpoints: { paid: "GET /holidays", openapi: "GET /openapi.json" },
  })
);

app.get("/openapi.json", (c) =>
  c.json({
    openapi: "3.0.3",
    info: {
      title: "Libur Indonesia",
      version: "1.1.0",
      description:
        "Indonesian public holidays (libur nasional) and joint leave days (cuti bersama). Official SKB 3 Menteri data for 2020-2027; calculated estimates (official:false) for years without a decree. $0.001 per call in USDC on Base (x402).",
    },
    paths: {
      "/holidays": {
        get: {
          summary: "List holidays by year, or check one date",
          parameters: [
            { name: "year", in: "query", schema: { type: "integer" }, description: "e.g. 2027" },
            { name: "date", in: "query", schema: { type: "string" }, description: "YYYY-MM-DD, e.g. 2027-03-10" },
            {
              name: "type",
              in: "query",
              schema: { type: "string", enum: ["national", "joint_leave"] },
              description: "Optional filter when listing by year",
            },
          ],
          "x-payment-info": paymentInfo,
          responses: {
            "200": { description: "Holiday data" },
            "402": { description: "Payment required" },
          },
        },
      },
    },
  })
);

function answer(c) {
  const date = c.req.query("date");
  const yearRaw = c.req.query("year");
  const type = c.req.query("type");

  if (date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return c.json({ error: "date must be YYYY-MM-DD" }, 400);
    }
    const year = Number(date.slice(0, 4));
    if (year < 1900 || year > 2200) {
      return c.json({ error: "year out of supported range (1900-2200)" }, 400);
    }
    const h = findHoliday(date);
    return c.json({
      country: "ID",
      date,
      ...dayNames(date),
      is_holiday: Boolean(h),
      holiday: h,
      official: isOfficialYear(year),
      source: sourceForYear(year),
    });
  }

  const year = yearRaw ? Number(yearRaw) : new Date().getUTCFullYear();
  if (!Number.isInteger(year) || year < 1900 || year > 2200) {
    return c.json({ error: "year must be an integer in 1900-2200" }, 400);
  }
  const { official, source, holidays } = holidaysForYear(year);
  let list = holidays;
  if (type) {
    if (!["national", "joint_leave"].includes(type)) {
      return c.json({ error: "type must be national or joint_leave" }, 400);
    }
    list = list.filter((h) => h.type === type);
  }
  return c.json({
    country: "ID",
    year,
    count: list.length,
    official,
    source,
    holidays: list,
  });
}

app.get("/holidays", async (c) => {
  const encoded = c.req.header("PAYMENT-SIGNATURE");
  const offer = makeOffer(c);
  if (!encoded) {
    return c.json(offer, 402, { "PAYMENT-REQUIRED": btoa(JSON.stringify(offer)) });
  }

  let payment;
  try {
    payment = JSON.parse(atob(encoded));
  } catch {
    return c.json({ error: "Invalid payment" }, 400);
  }

  const body = { x402Version: 2, paymentPayload: payment, paymentRequirements: offer.accepts[0] };
  const headers = { "content-type": "application/json" };

  const verify = await fetch(`${FACILITATOR}/verify`, { method: "POST", headers, body: JSON.stringify(body) });
  const verified = await verify.json().catch(() => ({}));
  if (!verify.ok || !verified.isValid) {
    return c.json({ error: "Payment verification failed" }, 402);
  }

  const settle = await fetch(`${FACILITATOR}/settle`, { method: "POST", headers, body: JSON.stringify(body) });
  const settlement = await settle.json().catch(() => ({}));
  if (!settle.ok || !settlement.success) {
    return c.json({ error: "Payment settlement failed" }, 502);
  }

  const res = answer(c);
  res.headers.set("PAYMENT-RESPONSE", btoa(JSON.stringify(settlement)));
  return res;
});

export default app;
