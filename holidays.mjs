// Indonesian public holidays (libur nasional) and joint leave days (cuti bersama).
// Sources (official SKB 3 Menteri decrees):
// - 2026: SKB No. 1497/2025, 2/2025, 5/2025, signed 19 Sep 2025 — 17 national + 8 joint leave.
// - 2027: SKB No. 1205/2026, 3/2026, 2/2026, signed 15 Sep 2026 — 18 national + 8 joint leave.
// Islamic dates follow the decree; the Ministry of Religious Affairs may confirm
// Idul Fitri / Idul Adha by sidang isbat, which can shift a date by one day.

export const SOURCES = {
  2026: "SKB 3 Menteri No. 1497/2025, 2/2025, 5/2025 (19 Sep 2025)",
  2027: "SKB 3 Menteri No. 1205/2026, 3/2026, 2/2026 (15 Sep 2026)",
};

// [date, name_id, name_en, type]  type: "national" | "joint_leave"
const RAW = [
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

export const HOLIDAYS = RAW.map(([date, name_id, name_en, type]) => ({
  date,
  ...dayNames(date),
  name_id,
  name_en,
  type,
}));

export const BY_DATE = new Map(HOLIDAYS.map((h) => [h.date, h]));
export const YEARS = [...new Set(HOLIDAYS.map((h) => Number(h.date.slice(0, 4))))].sort();
