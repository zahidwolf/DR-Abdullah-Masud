export const VISITING_HOURS = {
  days: 'Saturday – Thursday',
  time: '5:00 PM – 10:00 PM',
  closedDay: 'Friday',
  closedLabel: 'Closed',
  summary: 'Saturday – Thursday: 5:00 PM – 10:00 PM',
  closedSummary: 'Friday: Closed',
  appointmentTimeSlots: [
    '5:00 PM',
    '5:30 PM',
    '6:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
    '8:00 PM',
    '8:30 PM',
    '9:00 PM',
    '9:30 PM',
  ],
} as const;

export function isFridayDateString(dateStr: string): boolean {
  if (!dateStr) return false;
  return new Date(`${dateStr}T12:00:00`).getDay() === 5;
}
