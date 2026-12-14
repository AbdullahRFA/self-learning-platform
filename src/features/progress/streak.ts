const DAY_MS = 86_400_000;

export function dhakaDate(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function nextStudyStreak(streak: number, previousDate: string | null, activityDate: string): number {
  if (previousDate === activityDate) return streak;
  const daysApart = previousDate
    ? (Date.parse(`${activityDate}T00:00:00Z`) - Date.parse(`${previousDate}T00:00:00Z`)) / DAY_MS
    : Number.NaN;
  return daysApart === 1 ? streak + 1 : 1;
}
