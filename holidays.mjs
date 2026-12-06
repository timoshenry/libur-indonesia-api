// Indonesian public holidays (libur nasional) and joint leave days (cuti bersama).
// Official data (SKB 3 Menteri decrees), national holidays for 2020-2027;
// joint leave included where already published here (2026-2027):
// - 2020: SKB No. 728/2019, 555/2019, 2/2019 — 16 national.
// - 2021: SKB No. 712/2021, 1/2021, 3/2021 (revision, incl. shifted dates) — 16 national entries.
// - 2022: SKB No. 963/2021, 3/2021, 4/2021 — 16 national.
// - 2023: SKB No. 1006/2022, 3/2022, 3/2022 — 16 national.
// - 2024: SKB No. 855/2023, 3/2023, 4/2023 — 17 national.
// - 2025: SKB No. 1017/2024, 2/2024, 2/2024 — 17 national.
// - 2026: SKB No. 1497/2025, 2/2025, 5/2025 — 17 national + 8 joint leave.
// - 2027: SKB No. 1205/2026, 3/2026, 2/2026 — 18 national + 8 joint leave.
// Years without a decree (2028 onwards) are calculated estimates — see
// generator.mjs; Islamic dates there may shift by one day once the SKB and
// sidang isbat decisions are issued.

import { generateYear } from "./generator.mjs";

export const SOURCES = {
  2020: "SKB 3 Menteri No. 728/2019, 555/2019, 2/2019",
  2021: "SKB 3 Menteri No. 712/2021, 1/2021, 3/2021",
  2022: "SKB 3 Menteri No. 963/2021, 3/2021, 4/2021",
  2023: "SKB 3 Menteri No. 1006/2022, 3/2022, 3/2022",
  2024: "SKB 3 Menteri No. 855/2023, 3/2023, 4/2023",
  2025: "SKB 3 Menteri No. 1017/2024, 2/2024, 2/2024",
  2026: "SKB 3 Menteri No. 1497/2025, 2/2025, 5/2025 (19 Sep 2025)",
  2027: "SKB 3 Menteri No. 1205/2026, 3/2026, 2/2026 (15 Sep 2026)",
};

export const ESTIMATE_SOURCE =
  "Calculated estimate (no SKB decree yet): fixed dates exact, Islamic dates from the tabular Hijri calendar and may shift by one day";

export const OFFICIAL_YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
export const ESTIMATED_YEARS = [2028, 2029, 2030];

// [date, name_id, name_en, type]  type: "national" | "joint_leave"
const RAW = [
  // ---- 2020 national ----
  ["2020-01-01", "Tahun Baru 2020 Masehi", "New Year's Day 2020", "national"],
  ["2020-01-25", "Tahun Baru Imlek 2571 Kongzili", "Chinese New Year 2571 Kongzili", "national"],
  ["2020-03-22", "Isra Mikraj Nabi Muhammad S.A.W.", "Isra and Mi'raj of Prophet Muhammad", "national"],
  ["2020-03-25", "Hari Suci Nyepi (Tahun Baru Saka 1942)", "Nyepi Day (Saka New Year 1942)", "national"],
  ["2020-04-10", "Wafat Yesus Kristus", "Good Friday", "national"],
  ["2020-05-01", "Hari Buruh Internasional", "International Workers' Day", "national"],
  ["2020-05-07", "Hari Raya Waisak 2564 BE", "Vesak Day 2564 BE", "national"],
  ["2020-05-21", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ", "national"],
  ["2020-05-24", "Idul Fitri 1441 Hijriah", "Eid al-Fitr 1441 Hijri, day 1", "national"],
  ["2020-05-25", "Idul Fitri 1441 Hijriah", "Eid al-Fitr 1441 Hijri, day 2", "national"],
  ["2020-06-01", "Hari Lahir Pancasila", "Pancasila Day", "national"],
  ["2020-07-31", "Idul Adha 1441 Hijriah", "Eid al-Adha 1441 Hijri", "national"],
  ["2020-08-17", "Proklamasi Kemerdekaan", "Independence Day of Indonesia", "national"],
  ["2020-08-20", "1 Muharam Tahun Baru Islam 1442 Hijriah", "Islamic New Year 1442 Hijri", "national"],
  ["2020-10-29", "Maulid Nabi Muhammad S.A.W.", "Mawlid of Prophet Muhammad", "national"],
  ["2020-12-25", "Kelahiran Yesus Kristus (Natal)", "Christmas Day", "national"],
  // ---- 2021 national (13 May carries two holidays: Ascension + Idul Fitri day 1) ----
  ["2021-01-01", "Tahun Baru 2021 Masehi", "New Year's Day 2021", "national"],
  ["2021-02-12", "Tahun Baru Imlek 2572 Kongzili", "Chinese New Year 2572 Kongzili", "national"],
  ["2021-03-11", "Isra Mikraj Nabi Muhammad S.A.W.", "Isra and Mi'raj of Prophet Muhammad", "national"],
  ["2021-03-14", "Hari Suci Nyepi (Tahun Baru Saka 1943)", "Nyepi Day (Saka New Year 1943)", "national"],
  ["2021-04-02", "Wafat Yesus Kristus", "Good Friday", "national"],
  ["2021-05-01", "Hari Buruh Internasional", "International Workers' Day", "national"],
  ["2021-05-13", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ", "national"],
  ["2021-05-13", "Idul Fitri 1442 Hijriah", "Eid al-Fitr 1442 Hijri, day 1", "national"],
  ["2021-05-14", "Idul Fitri 1442 Hijriah", "Eid al-Fitr 1442 Hijri, day 2", "national"],
  ["2021-05-26", "Hari Raya Waisak 2565 BE", "Vesak Day 2565 BE", "national"],
  ["2021-06-01", "Hari Lahir Pancasila", "Pancasila Day", "national"],
  ["2021-07-20", "Idul Adha 1442 Hijriah", "Eid al-Adha 1442 Hijri", "national"],
  ["2021-08-11", "1 Muharam Tahun Baru Islam 1443 Hijriah", "Islamic New Year 1443 Hijri", "national"],
  ["2021-08-17", "Proklamasi Kemerdekaan", "Independence Day of Indonesia", "national"],
  ["2021-10-20", "Maulid Nabi Muhammad S.A.W.", "Mawlid of Prophet Muhammad", "national"],
  ["2021-12-25", "Kelahiran Yesus Kristus (Natal)", "Christmas Day", "national"],
  // ---- 2022 national ----
  ["2022-01-01", "Tahun Baru 2022 Masehi", "New Year's Day 2022", "national"],
  ["2022-02-01", "Tahun Baru Imlek 2573 Kongzili", "Chinese New Year 2573 Kongzili", "national"],
  ["2022-02-28", "Isra Mikraj Nabi Muhammad S.A.W.", "Isra and Mi'raj of Prophet Muhammad", "national"],
  ["2022-03-03", "Hari Suci Nyepi (Tahun Baru Saka 1944)", "Nyepi Day (Saka New Year 1944)", "national"],
  ["2022-04-15", "Wafat Yesus Kristus", "Good Friday", "national"],
  ["2022-05-01", "Hari Buruh Internasional", "International Workers' Day", "national"],
  ["2022-05-02", "Idul Fitri 1443 Hijriah", "Eid al-Fitr 1443 Hijri, day 1", "national"],
  ["2022-05-03", "Idul Fitri 1443 Hijriah", "Eid al-Fitr 1443 Hijri, day 2", "national"],
  ["2022-05-16", "Hari Raya Waisak 2566 BE", "Vesak Day 2566 BE", "national"],
  ["2022-05-26", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ", "national"],
  ["2022-06-01", "Hari Lahir Pancasila", "Pancasila Day", "national"],
  ["2022-07-09", "Idul Adha 1443 Hijriah", "Eid al-Adha 1443 Hijri", "national"],
  ["2022-07-30", "1 Muharam Tahun Baru Islam 1444 Hijriah", "Islamic New Year 1444 Hijri", "national"],
  ["2022-08-17", "Proklamasi Kemerdekaan", "Independence Day of Indonesia", "national"],
  ["2022-10-08", "Maulid Nabi Muhammad S.A.W.", "Mawlid of Prophet Muhammad", "national"],
  ["2022-12-25", "Kelahiran Yesus Kristus (Natal)", "Christmas Day", "national"],
  // ---- 2023 national ----
  ["2023-01-01", "Tahun Baru 2023 Masehi", "New Year's Day 2023", "national"],
  ["2023-01-22", "Tahun Baru Imlek 2574 Kongzili", "Chinese New Year 2574 Kongzili", "national"],
  ["2023-02-18", "Isra Mikraj Nabi Muhammad S.A.W.", "Isra and Mi'raj of Prophet Muhammad", "national"],
  ["2023-03-22", "Hari Suci Nyepi (Tahun Baru Saka 1945)", "Nyepi Day (Saka New Year 1945)", "national"],
  ["2023-04-07", "Wafat Yesus Kristus", "Good Friday", "national"],
  ["2023-04-22", "Idul Fitri 1444 Hijriah", "Eid al-Fitr 1444 Hijri, day 1", "national"],
  ["2023-04-23", "Idul Fitri 1444 Hijriah", "Eid al-Fitr 1444 Hijri, day 2", "national"],
  ["2023-05-01", "Hari Buruh Internasional", "International Workers' Day", "national"],
  ["2023-05-18", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ", "national"],
  ["2023-06-01", "Hari Lahir Pancasila", "Pancasila Day", "national"],
  ["2023-06-04", "Hari Raya Waisak 2567 BE", "Vesak Day 2567 BE", "national"],
  ["2023-06-29", "Idul Adha 1444 Hijriah", "Eid al-Adha 1444 Hijri", "national"],
  ["2023-07-19", "1 Muharam Tahun Baru Islam 1445 Hijriah", "Islamic New Year 1445 Hijri", "national"],
  ["2023-08-17", "Proklamasi Kemerdekaan", "Independence Day of Indonesia", "national"],
  ["2023-09-28", "Maulid Nabi Muhammad S.A.W.", "Mawlid of Prophet Muhammad", "national"],
  ["2023-12-25", "Kelahiran Yesus Kristus (Natal)", "Christmas Day", "national"],
  // ---- 2024 national ----
  ["2024-01-01", "Tahun Baru 2024 Masehi", "New Year's Day 2024", "national"],
  ["2024-02-08", "Isra Mikraj Nabi Muhammad S.A.W.", "Isra and Mi'raj of Prophet Muhammad", "national"],
  ["2024-02-10", "Tahun Baru Imlek 2575 Kongzili", "Chinese New Year 2575 Kongzili", "national"],
  ["2024-03-11", "Hari Suci Nyepi (Tahun Baru Saka 1946)", "Nyepi Day (Saka New Year 1946)", "national"],
  ["2024-03-29", "Wafat Yesus Kristus", "Good Friday", "national"],
  ["2024-03-31", "Kebangkitan Yesus Kristus (Paskah)", "Easter Sunday", "national"],
  ["2024-04-10", "Idul Fitri 1445 Hijriah", "Eid al-Fitr 1445 Hijri, day 1", "national"],
  ["2024-04-11", "Idul Fitri 1445 Hijriah", "Eid al-Fitr 1445 Hijri, day 2", "national"],
  ["2024-05-01", "Hari Buruh Internasional", "International Workers' Day", "national"],
  ["2024-05-09", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ", "national"],
  ["2024-05-23", "Hari Raya Waisak 2568 BE", "Vesak Day 2568 BE", "national"],
  ["2024-06-01", "Hari Lahir Pancasila", "Pancasila Day", "national"],
  ["2024-06-17", "Idul Adha 1445 Hijriah", "Eid al-Adha 1445 Hijri", "national"],
  ["2024-07-07", "1 Muharam Tahun Baru Islam 1446 Hijriah", "Islamic New Year 1446 Hijri", "national"],
  ["2024-08-17", "Proklamasi Kemerdekaan", "Independence Day of Indonesia", "national"],
  ["2024-09-16", "Maulid Nabi Muhammad S.A.W.", "Mawlid of Prophet Muhammad", "national"],
  ["2024-12-25", "Kelahiran Yesus Kristus (Natal)", "Christmas Day", "national"],
  // ---- 2025 national ----
  ["2025-01-01", "Tahun Baru 2025 Masehi", "New Year's Day 2025", "national"],
  ["2025-01-27", "Isra Mikraj Nabi Muhammad S.A.W.", "Isra and Mi'raj of Prophet Muhammad", "national"],
  ["2025-01-29", "Tahun Baru Imlek 2576 Kongzili", "Chinese New Year 2576 Kongzili", "national"],
  ["2025-03-29", "Hari Suci Nyepi (Tahun Baru Saka 1947)", "Nyepi Day (Saka New Year 1947)", "national"],
  ["2025-03-31", "Idul Fitri 1446 Hijriah", "Eid al-Fitr 1446 Hijri, day 1", "national"],
  ["2025-04-01", "Idul Fitri 1446 Hijriah", "Eid al-Fitr 1446 Hijri, day 2", "national"],
  ["2025-04-18", "Wafat Yesus Kristus", "Good Friday", "national"],
  ["2025-04-20", "Kebangkitan Yesus Kristus (Paskah)", "Easter Sunday", "national"],
  ["2025-05-01", "Hari Buruh Internasional", "International Workers' Day", "national"],
  ["2025-05-12", "Hari Raya Waisak 2569 BE", "Vesak Day 2569 BE", "national"],
  ["2025-05-29", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ", "national"],
  ["2025-06-01", "Hari Lahir Pancasila", "Pancasila Day", "national"],
  ["2025-06-06", "Idul Adha 1446 Hijriah", "Eid al-Adha 1446 Hijri", "national"],
  ["2025-06-27", "1 Muharam Tahun Baru Islam 1447 Hijriah", "Islamic New Year 1447 Hijri", "national"],
  ["2025-08-17", "Proklamasi Kemerdekaan", "Independence Day of Indonesia", "national"],
  ["2025-09-05", "Maulid Nabi Muhammad S.A.W.", "Mawlid of Prophet Muhammad", "national"],
  ["2025-12-25", "Kelahiran Yesus Kristus (Natal)", "Christmas Day", "national"],
  // ---- 2026 national ----
  ["2026-01-01", "Tahun Baru 2026 Masehi", "New Year's Day 2026", "national"],
  ["2026-01-16", "Isra Mikraj Nabi Muhammad S.A.W.", "Isra and Mi'raj of Prophet Muhammad", "national"],
  ["2026-02-17", "Tahun Baru Imlek 2577 Kongzili", "Chinese New Year 2577 Kongzili", "national"],
  ["2026-03-19", "Hari Suci Nyepi (Tahun Baru Saka 1948)", "Nyepi Day (Saka New Year 1948)", "national"],
  ["2026-03-21", "Idul Fitri 1447 Hijriah", "Eid al-Fitr 1447 Hijri, day 1", "national"],
  ["2026-03-22", "Idul Fitri 1447 Hijriah", "Eid al-Fitr 1447 Hijri, day 2", "national"],
  ["2026-04-03", "Wafat Yesus Kristus", "Good Friday", "national"],
  ["2026-04-05", "Kebangkitan Yesus Kristus (Paskah)", "Easter Sunday", "national"],
  ["2026-05-01", "Hari Buruh Internasional", "International Workers' Day", "national"],
  ["2026-05-14", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ", "national"],
  ["2026-05-27", "Idul Adha 1447 Hijriah", "Eid al-Adha 1447 Hijri", "national"],
  ["2026-05-31", "Hari Raya Waisak 2570 BE", "Vesak Day 2570 BE", "national"],
  ["2026-06-01", "Hari Lahir Pancasila", "Pancasila Day", "national"],
  ["2026-06-16", "1 Muharam Tahun Baru Islam 1448 Hijriah", "Islamic New Year 1448 Hijri", "national"],
  ["2026-08-17", "Proklamasi Kemerdekaan", "Independence Day of Indonesia", "national"],
  ["2026-08-25", "Maulid Nabi Muhammad S.A.W.", "Mawlid of Prophet Muhammad", "national"],
  ["2026-12-25", "Kelahiran Yesus Kristus (Natal)", "Christmas Day", "national"],
  // ---- 2026 joint leave ----
  ["2026-02-16", "Tahun Baru Imlek 2577 Kongzili", "Chinese New Year 2577 Kongzili (joint leave)", "joint_leave"],
  ["2026-03-18", "Hari Suci Nyepi (Tahun Baru Saka 1948)", "Nyepi Day (joint leave)", "joint_leave"],
  ["2026-03-20", "Idul Fitri 1447 Hijriah", "Eid al-Fitr 1447 Hijri (joint leave)", "joint_leave"],
  ["2026-03-23", "Idul Fitri 1447 Hijriah", "Eid al-Fitr 1447 Hijri (joint leave)", "joint_leave"],
  ["2026-03-24", "Idul Fitri 1447 Hijriah", "Eid al-Fitr 1447 Hijri (joint leave)", "joint_leave"],
  ["2026-05-15", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ (joint leave)", "joint_leave"],
  ["2026-05-28", "Idul Adha 1447 Hijriah", "Eid al-Adha 1447 Hijri (joint leave)", "joint_leave"],
  ["2026-12-24", "Kelahiran Yesus Kristus (Natal)", "Christmas Day (joint leave)", "joint_leave"],
  // ---- 2027 national ----
  ["2027-01-01", "Tahun Baru 2027 Masehi", "New Year's Day 2027", "national"],
  ["2027-01-05", "Isra Mikraj Nabi Muhammad S.A.W. 1448 Hijriah", "Isra and Mi'raj of Prophet Muhammad 1448 Hijri", "national"],
  ["2027-02-06", "Tahun Baru Imlek 2578 Kongzili", "Chinese New Year 2578 Kongzili", "national"],
  ["2027-03-08", "Hari Suci Nyepi (Tahun Baru Saka 1949)", "Nyepi Day (Saka New Year 1949)", "national"],
  ["2027-03-10", "Idul Fitri 1448 Hijriah", "Eid al-Fitr 1448 Hijri, day 1", "national"],
  ["2027-03-11", "Idul Fitri 1448 Hijriah", "Eid al-Fitr 1448 Hijri, day 2", "national"],
  ["2027-03-26", "Wafat Yesus Kristus", "Good Friday", "national"],
  ["2027-03-28", "Kebangkitan Yesus Kristus (Paskah)", "Easter Sunday", "national"],
  ["2027-05-01", "Hari Buruh Internasional", "International Workers' Day", "national"],
  ["2027-05-06", "Kenaikan Yesus Kristus", "Ascension Day of Jesus Christ", "national"],
  ["2027-05-17", "Idul Adha 1448 Hijriah", "Eid al-Adha 1448 Hijri", "national"],
  ["2027-05-20", "Hari Raya Waisak 2571 BE", "Vesak Day 2571 BE", "national"],
  ["2027-06-01", "Hari Lahir Pancasila", "Pancasila Day", "national"],
  ["2027-06-06", "1 Muharam Tahun Baru Islam 1449 Hijriah", "Islamic New Year 1449 Hijri", "national"],
  ["2027-08-15", "Maulid Nabi Muhammad S.A.W.", "Mawlid of Prophet Muhammad", "national"],
  ["2027-08-17", "Proklamasi Kemerdekaan", "Independence Day of Indonesia", "national"],
  ["2027-12-25", "Kelahiran Yesus Kristus (Natal)", "Christmas Day", "national"],
  ["2027-12-26", "Isra Mikraj Nabi Muhammad S.A.W. 1449 Hijriah", "Isra and Mi'raj of Prophet Muhammad 1449 Hijri", "national"],
  // ---- 2027 joint leave ----
  ["2027-02-05", "Tahun Baru Imlek 2578 Kongzili", "Chinese New Year 2578 Kongzili (joint leave)", "joint_leave"],
  ["2027-03-09", "Idul Fitri 1448 Hijriah", "Eid al-Fitr 1448 Hijri (joint leave)", "joint_leave"],
  ["2027-03-12", "Idul Fitri 1448 Hijriah", "Eid al-Fitr 1448 Hijri (joint leave)", "joint_leave"],
  ["2027-03-15", "Idul Fitri 1448 Hijriah", "Eid al-Fitr 1448 Hijri (joint leave)", "joint_leave"],
  ["2027-03-25", "Wafat Yesus Kristus", "Good Friday (joint leave)", "joint_leave"],
  ["2027-05-18", "Idul Adha 1448 Hijriah", "Eid al-Adha 1448 Hijri (joint leave)", "joint_leave"],
  ["2027-05-19", "Hari Raya Waisak 2571 BE", "Vesak Day 2571 BE (joint leave)", "joint_leave"],
  ["2027-12-24", "Kelahiran Yesus Kristus (Natal)", "Christmas Day (joint leave)", "joint_leave"],
];

const DAY_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAY_ID = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export function dayNames(isoDate) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  const i = d.getUTCDay();
  return { day_en: DAY_EN[i], day_id: DAY_ID[i], weekend: i === 0 || i === 6 };
}

function toHoliday([date, name_id, name_en, type]) {
  return { date, ...dayNames(date), name_id, name_en, type };
}

const OFFICIAL = RAW.map(toHoliday);
const ESTIMATED = ESTIMATED_YEARS.flatMap((y) => generateYear(y).map(toHoliday));

export const HOLIDAYS = [...OFFICIAL, ...ESTIMATED];
export const BY_DATE = new Map(HOLIDAYS.map((h) => [h.date, h]));
export const YEARS = [...new Set(HOLIDAYS.map((h) => Number(h.date.slice(0, 4))))].sort();

export function isOfficialYear(year) {
  return OFFICIAL_YEARS.includes(year);
}

export function sourceForYear(year) {
  return isOfficialYear(year) ? SOURCES[year] : ESTIMATE_SOURCE;
}

// Full holiday list for any year: official data, precomputed estimates
// (2028-2030), or an on-the-fly calculated estimate for any other year.
export function holidaysForYear(year) {
  const official = isOfficialYear(year);
  const list = HOLIDAYS.filter((h) => h.date.startsWith(String(year)));
  if (list.length) return { official, source: sourceForYear(year), holidays: list };
  return { official: false, source: ESTIMATE_SOURCE, holidays: generateYear(year).map(toHoliday) };
}

export function findHoliday(isoDate) {
  const known = BY_DATE.get(isoDate);
  if (known) return known;
  const year = Number(isoDate.slice(0, 4));
  if (isOfficialYear(year) || ESTIMATED_YEARS.includes(year)) return null;
  return generateYear(year).map(toHoliday).find((h) => h.date === isoDate) ?? null;
}
