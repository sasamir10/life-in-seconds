import { isValid, parseISO } from "date-fns";
import { formatInTimeZone, fromZonedTime, toZonedTime } from "date-fns-tz";

import { BIRTHDAY_CONFIG } from "@/config/birthday";

export const TIME_ZONE = BIRTHDAY_CONFIG.timezone;

// Validate the configured birth date.
const parsedBirthDate = parseISO(BIRTHDAY_CONFIG.date);

if (!isValid(parsedBirthDate)) {
    throw new Error("Invalid birthday configuration.");
}

// Convert the birthday's Dhaka local time into a UTC instant.
export function getBirthDate(): Date {
    const birthDateTime = `${BIRTHDAY_CONFIG.date}T${BIRTHDAY_CONFIG.time}:00`;

    return fromZonedTime(birthDateTime, TIME_ZONE);
}

// Get the current date and time represented in Dhaka's timezone.
export function getCurrentDhakaDate(date: Date = new Date()): Date {
    return toZonedTime(date, TIME_ZONE);
}

// Format any date using the Dhaka timezone.
export function formatDhakaDate(date: Date, formatString: string): string {
    return formatInTimeZone(date, TIME_ZONE, formatString);
}
