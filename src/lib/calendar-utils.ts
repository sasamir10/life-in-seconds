import { format, getDay, getDaysInMonth } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";

import { TIME_ZONE } from "@/lib/date-utils";

export type CalendarDayStatus = "empty" | "past" | "today" | "future";

export interface CalendarDay {
    day: number | null;
    dateKey: string | null;
    status: CalendarDayStatus;
}

export interface CalendarMonthData {
    year: number;
    month: number;
    monthName: string;
    daysInMonth: number;
    firstDayOfWeek: number;
    days: CalendarDay[];
}

function getDateKey(year: number, month: number, day: number): string {
    const formattedMonth = String(month).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");

    return `${year}-${formattedMonth}-${formattedDay}`;
}

function createEmptyDay(): CalendarDay {
    return {
        day: null,
        dateKey: null,
        status: "empty",
    };
}

export function getCalendarMonthData(
    year: number,
    month: number,
    currentDate: Date = new Date(),
): CalendarMonthData {
    if (!Number.isInteger(year) || year < 1) {
        throw new Error("Invalid calendar year.");
    }

    if (!Number.isInteger(month) || month < 1 || month > 12) {
        throw new Error("Month must be between 1 and 12.");
    }

    if (!Number.isFinite(currentDate.getTime())) {
        throw new Error("Invalid current date.");
    }

    const firstDate = new Date(year, month - 1, 1, 12);

    const daysInMonth = getDaysInMonth(firstDate);
    const firstDayOfWeek = getDay(firstDate);

    const todayKey = formatInTimeZone(currentDate, TIME_ZONE, "yyyy-MM-dd");

    const days: CalendarDay[] = [];

    // Add empty cells before the first day of the month.
    for (let i = 0; i < firstDayOfWeek; i++) {
        days.push(createEmptyDay());
    }

    // Generate all calendar days.
    for (let day = 1; day <= daysInMonth; day++) {
        const dateKey = getDateKey(year, month, day);

        let status: CalendarDayStatus;

        if (dateKey < todayKey) {
            status = "past";
        } else if (dateKey === todayKey) {
            status = "today";
        } else {
            status = "future";
        }

        days.push({
            day,
            dateKey,
            status,
        });
    }

    // Complete the final calendar row.
    while (days.length % 7 !== 0) {
        days.push(createEmptyDay());
    }

    return {
        year,
        month,
        monthName: format(firstDate, "MMMM yyyy"),
        daysInMonth,
        firstDayOfWeek,
        days,
    };
}

// Get the current calendar month in Asia/Dhaka timezone.
export function getCurrentCalendarMonth(
    currentDate: Date = new Date(),
): CalendarMonthData {
    if (!Number.isFinite(currentDate.getTime())) {
        throw new Error("Invalid current date.");
    }

    const [year, month] = formatInTimeZone(currentDate, TIME_ZONE, "yyyy-MM")
        .split("-")
        .map(Number);

    return getCalendarMonthData(year, month, currentDate);
}

export function getAdjacentCalendarMonth(
    year: number,
    month: number,
    monthOffset: number,
): { year: number; month: number } {
    if (
        !Number.isInteger(year) ||
        year < 1 ||
        !Number.isInteger(month) ||
        month < 1 ||
        month > 12 ||
        !Number.isInteger(monthOffset)
    ) {
        throw new Error("Invalid calendar month navigation parameters.");
    }

    const totalMonths = year * 12 + (month - 1) + monthOffset;

    const nextYear = Math.floor(totalMonths / 12);
    const nextMonth = (totalMonths % 12) + 1;

    if (nextYear < 1) {
        throw new Error("Calendar year must be greater than zero.");
    }

    return {
        year: nextYear,
        month: nextMonth,
    };
}
