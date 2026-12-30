export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date to be confirmed';
  return new Intl.DateTimeFormat('en-ZM', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

export function daysRemaining(value: string): number {
  const end = new Date(value).getTime();
  if (Number.isNaN(end)) return 0;
  return Math.ceil((end - Date.now()) / 86_400_000);
}
