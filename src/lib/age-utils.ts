import { intervalToDuration } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";

import { getBirthDate, TIME_ZONE } from "@/lib/date-utils";

export interface AgeBreakdown {
    years: number;
    months: number;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

// Convert a date into a timezone-aware calendar representation.
function getZonedDate(date: Date): Date {
    const parts = formatInTimeZone(date, TIME_ZONE, "yyyy-MM-dd-HH-mm-ss")
        .split("-")
        .map(Number);

    const [year, month, day, hours, minutes, seconds] = parts;

    return new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds));
}

// Calculate the exact age using calendar-based differences.
export function calculateAge(currentDate: Date = new Date()): AgeBreakdown {
    const birthDate = getBirthDate();

    if (
        Number.isNaN(currentDate.getTime()) ||
        currentDate.getTime() < birthDate.getTime()
    ) {
        throw new Error("Current date must be valid and after the birth date.");
    }

    const start = getZonedDate(birthDate);
    const end = getZonedDate(currentDate);

    const duration = intervalToDuration({
        start,
        end,
    });

    return {
        years: duration.years ?? 0,
        months: duration.months ?? 0,
        days: duration.days ?? 0,
        hours: duration.hours ?? 0,
        minutes: duration.minutes ?? 0,
        seconds: duration.seconds ?? 0,
    };
}
