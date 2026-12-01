export function formatLocalDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

export function parseLocalDateInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) return null;
  return date;
}

export function calendarDaysBetween(start: Date, end: Date): number {
  const startDay = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate()) / 86400000;
  const endDay = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) / 86400000;
  return Math.abs(endDay - startDay);
}

function addCalendarYearsClamped(date: Date, years: number): Date {
  const year = date.getFullYear() + years;
  const month = date.getMonth();
  const day = Math.min(date.getDate(), new Date(year, month + 1, 0).getDate());
  return new Date(year, month, day, date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds());
}

function addCalendarMonthsClamped(date: Date, months: number): Date {
  const firstOfTargetMonth = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(
    firstOfTargetMonth.getFullYear(),
    firstOfTargetMonth.getMonth() + 1,
    0
  ).getDate();
  return new Date(
    firstOfTargetMonth.getFullYear(),
    firstOfTargetMonth.getMonth(),
    Math.min(date.getDate(), lastDay),
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds()
  );
}

export function calendarDateDifference(start: Date, end: Date): {
  years: number;
  months: number;
  days: number;
  totalDays: number;
} {
  const earlier = start.getTime() <= end.getTime() ? start : end;
  const later = start.getTime() <= end.getTime() ? end : start;

  let years = later.getFullYear() - earlier.getFullYear();
  let cursor = addCalendarYearsClamped(earlier, years);
  if (cursor.getTime() > later.getTime()) {
    years -= 1;
    cursor = addCalendarYearsClamped(earlier, years);
  }

  let months =
    (later.getFullYear() - cursor.getFullYear()) * 12 +
    (later.getMonth() - cursor.getMonth());
  let monthCursor = addCalendarMonthsClamped(cursor, months);
  if (monthCursor.getTime() > later.getTime()) {
    months -= 1;
    monthCursor = addCalendarMonthsClamped(cursor, months);
  }

  return {
    years,
    months,
    days: calendarDaysBetween(monthCursor, later),
    totalDays: calendarDaysBetween(earlier, later),
  };
}

export function calendarDateTimeDifference(start: Date, end: Date): {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  totalMilliseconds: number;
} {
  const earlier = start.getTime() <= end.getTime() ? start : end;
  const later = start.getTime() <= end.getTime() ? end : start;

  let years = later.getFullYear() - earlier.getFullYear();
  let cursor = addCalendarYearsClamped(earlier, years);
  if (cursor.getTime() > later.getTime()) {
    years -= 1;
    cursor = addCalendarYearsClamped(earlier, years);
  }

  let months =
    (later.getFullYear() - cursor.getFullYear()) * 12 +
    (later.getMonth() - cursor.getMonth());
  let monthCursor = addCalendarMonthsClamped(cursor, months);
  if (monthCursor.getTime() > later.getTime()) {
    months -= 1;
    monthCursor = addCalendarMonthsClamped(cursor, months);
  }

  const remainingMs = Math.max(0, later.getTime() - monthCursor.getTime());
  const days = Math.floor(remainingMs / 86400000);
  const remainingAfterDays = remainingMs - days * 86400000;
  const hours = Math.floor(remainingAfterDays / 3600000);
  const minutes = Math.floor((remainingAfterDays % 3600000) / 60000);

  return {
    years,
    months,
    days,
    hours,
    minutes,
    totalMilliseconds: Math.abs(end.getTime() - start.getTime()),
  };
}

export function formatLocalDateTimeInput(date: Date): string {
  const datePart = formatLocalDateInput(date);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return datePart + "T" + hours + ":" + minutes;
}

export function addLocalCalendarDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function createLocalDateClamped(year: number, monthIndex: number, day: number): Date {
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  return new Date(year, monthIndex, Math.min(day, lastDay));
}
