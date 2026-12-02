const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
const dateLabel = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
const timeLabel = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });

export function money(cents: number) {
  return currency.format(cents / 100).replace(/\.00$/, "");
}

export function displayDate(date: string) {
  return dateLabel.format(new Date(`${date}T12:00:00Z`));
}

export function displayTime(time: string) {
  return timeLabel.format(new Date(`2000-01-01T${time}:00Z`));
}

export function timeRange(start: string, end: string) {
  return `${displayTime(start)} – ${displayTime(end)}`;
}

export function minutes(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

export function isDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const value = new Date(`${date}T12:00:00Z`);
  return !Number.isNaN(value.getTime()) && value.toISOString().slice(0, 10) === date;
}

export function isTime(time: string) {
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time);
}

export function readField(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}
