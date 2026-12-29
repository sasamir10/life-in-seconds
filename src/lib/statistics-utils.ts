import { getBirthDate } from "@/lib/date-utils";

export interface LifetimeStats {
    totalDays: number;
    totalHours: number;
    totalMinutes: number;
    totalSeconds: number;
}

const MILLISECONDS_PER_SECOND = 1000;
const MILLISECONDS_PER_MINUTE = 60 * MILLISECONDS_PER_SECOND;
const MILLISECONDS_PER_HOUR = 60 * MILLISECONDS_PER_MINUTE;
const MILLISECONDS_PER_DAY = 24 * MILLISECONDS_PER_HOUR;

export function calculateLifetimeStats(
    currentDate: Date = new Date(),
): LifetimeStats {
    const currentTimestamp = currentDate.getTime();

    if (!Number.isFinite(currentTimestamp)) {
        throw new Error("Invalid current date.");
    }

    const birthTimestamp = getBirthDate().getTime();
    const elapsedMilliseconds = currentTimestamp - birthTimestamp;

    if (elapsedMilliseconds < 0) {
        throw new Error("Current date cannot be before the birth date.");
    }

    return {
        totalDays: Math.floor(elapsedMilliseconds / MILLISECONDS_PER_DAY),
        totalHours: Math.floor(elapsedMilliseconds / MILLISECONDS_PER_HOUR),
        totalMinutes: Math.floor(elapsedMilliseconds / MILLISECONDS_PER_MINUTE),
        totalSeconds: Math.floor(elapsedMilliseconds / MILLISECONDS_PER_SECOND),
    };
}
