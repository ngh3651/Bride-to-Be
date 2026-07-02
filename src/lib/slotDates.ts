const DAY_INDEX: Record<string, number> = {
  일: 0,
  월: 1,
  화: 2,
  수: 3,
  목: 4,
  금: 5,
  토: 6,
};

export function getUpcomingDateForDay(dayLabel: string, from: Date = new Date()): Date {
  const date = new Date(from);
  date.setHours(0, 0, 0, 0);
  const diff = (DAY_INDEX[dayLabel] - date.getDay() + 7) % 7;
  date.setDate(date.getDate() + diff);
  return date;
}

export function formatSlotDate(date: Date): string {
  return `${date.getMonth() + 1}/${date.getDate()}`;
}
