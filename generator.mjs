// Estimated Indonesian national holidays for years without an SKB decree.
// Fixed dates are exact. Easter uses the Gregorian computus. Islamic dates
// use the tabular (arithmetic) Hijri calendar — the government decides by
// MABIMS hisab/rukyat, so an Islamic date may shift by one day once the SKB
// is issued. Imlek / Nyepi / Waisak come from published calendar tables and
// are only tabulated here for 2028-2030.

const DAY_MS = 86400000;

function iso(y, m, d) {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
function addDays(isoDate, n) {
  const t = new Date(`${isoDate}T00:00:00Z`).getTime() + n * DAY_MS;
  const d = new Date(t);
  return iso(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}

// Gregorian computus (Anonymous Gregorian algorithm) -> Easter Sunday.
function easterSunday(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return iso(year, month, day);
}

// Tabular Islamic calendar -> Julian Day Number -> Gregorian date.
function islamicToGregorian(hy, hm, hd) {
  const jd =
    hd + Math.ceil(29.5 * (hm - 1)) + (hy - 1) * 354 +
    Math.floor((3 + 11 * hy) / 30) + 1948439.5 - 1;
  // JDN -> Gregorian (Fliegel-Vandervoort)
  let a = Math.floor(jd + 0.5) + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d2 = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d2) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d2 - 4800 + Math.floor(m / 10);
  return iso(year, month, day);
}

// Published calendar tables (web sources: Wikipedia/Bali calendars for Nyepi,
// Chinese calendar for Imlek, Buddhist calendar for Waisak).
const CNY = { 2028: "2028-01-26", 2029: "2029-02-13", 2030: "2030-02-03" }; // Kongzili = year + 551
const NYEPI = { 2028: "2028-03-26", 2029: "2029-03-15", 2030: "2030-03-05" }; // Saka = year - 78
const WAISAK = { 2028: "2028-05-31", 2029: "2029-05-20", 2030: "2030-05-09" }; // BE = year + 544

const ISLAMIC_EVENTS = [
  [1, 1, (hy) => [`1 Muharam Tahun Baru Islam ${hy} Hijriah`, `Islamic New Year ${hy} Hijri`]],
  [3, 12, (hy) => [`Maulid Nabi Muhammad S.A.W. ${hy} Hijriah`, `Mawlid of Prophet Muhammad ${hy} Hijri`]],
  [7, 27, (hy) => [`Isra Mikraj Nabi Muhammad S.A.W. ${hy} Hijriah`, `Isra and Mi'raj of Prophet Muhammad ${hy} Hijri`]],
  [10, 1, (hy) => [`Idul Fitri ${hy} Hijriah`, `Eid al-Fitr ${hy} Hijri, day 1`]],
  [10, 2, (hy) => [`Idul Fitri ${hy} Hijriah`, `Eid al-Fitr ${hy} Hijri, day 2`]],
  [12, 10, (hy) => [`Idul Adha ${hy} Hijriah`, `Eid al-Adha ${hy} Hijri`]],
];

export function generateYear(year) {
  const out = [];
  const push = (date, name_id, name_en) => {
    if (Number(date.slice(0, 4)) === year) out.push([date, name_id, name_en, "national"]);
  };

  // Fixed dates
  push(iso(year, 1, 1), `Tahun Baru ${year} Masehi`, `New Year's Day ${year}`);
  push(iso(year, 5, 1), "Hari Buruh Internasional", "International Workers' Day");
  push(iso(year, 6, 1), "Hari Lahir Pancasila", "Pancasila Day");
  push(iso(year, 8, 17), "Proklamasi Kemerdekaan", "Independence Day of Indonesia");
  push(iso(year, 12, 25), "Kelahiran Yesus Kristus (Natal)", "Christmas Day");

  // Christian movable feasts
  const easter = easterSunday(year);
  push(addDays(easter, -2), "Wafat Yesus Kristus", "Good Friday");
  push(easter, "Kebangkitan Yesus Kristus (Paskah)", "Easter Sunday");
  push(addDays(easter, 39), "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ");

  // Islamic dates: scan the Hijri years that overlap this Gregorian year.
  const approxHy = Math.floor((year - 621) * 1.0307);
  for (let hy = approxHy - 1; hy <= approxHy + 1; hy++) {
    for (const [hm, hd, names] of ISLAMIC_EVENTS) {
      const [id, en] = names(hy);
      push(islamicToGregorian(hy, hm, hd), id, en);
    }
  }

  // Tabulated lunar festivals (2028-2030)
  if (CNY[year]) push(CNY[year], `Tahun Baru Imlek ${year + 551} Kongzili`, `Chinese New Year ${year + 551} Kongzili`);
  if (NYEPI[year]) push(NYEPI[year], `Hari Suci Nyepi (Tahun Baru Saka ${year - 78})`, `Nyepi Day (Saka New Year ${year - 78})`);
  if (WAISAK[year]) push(WAISAK[year], `Hari Raya Waisak ${year + 544} BE`, `Vesak Day ${year + 544} BE`);

  out.sort((a, b) => a[0].localeCompare(b[0]));
  return out;
}
