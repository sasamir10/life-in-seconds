import { useState } from "react";

import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Clock3,
    Heart,
    Hourglass,
    RotateCcw,
} from "lucide-react";

import { useLiveAge } from "@/hooks/use-live-age";
import { useLiveStatistics } from "@/hooks/use-live-statistics";

import {
    getAdjacentCalendarMonth,
    getCalendarMonthData,
    getCurrentCalendarMonth,
} from "@/lib/calendar-utils";

import { AnimatedNumber } from "@/components/counter/animated-number";
import { formatDhakaDate, getBirthDate } from "@/lib/date-utils";
import { motion, useReducedMotion } from "motion/react";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const numberFormatter = new Intl.NumberFormat("en-US");

function App() {
    const age = useLiveAge();
    const stats = useLiveStatistics();

    const prefersReducedMotion = useReducedMotion();
    const reduceMotion = prefersReducedMotion ?? false;

    const pageVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: reduceMotion ? 0 : 0.08,
            },
        },
    };

    const sectionVariants = {
        hidden: {
            opacity: 0,
            y: reduceMotion ? 0 : 16,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: reduceMotion ? 0 : 0.4,
                ease: "easeOut" as const,
            },
        },
    };
    const [selectedMonth, setSelectedMonth] = useState(() => {
        const current = getCurrentCalendarMonth();

        return {
            year: current.year,
            month: current.month,
        };
    });

    const now = new Date();

    const currentMonth = getCurrentCalendarMonth(now);

    const calendar = getCalendarMonthData(
        selectedMonth.year,
        selectedMonth.month,
        now,
    );

    const isCurrentMonth =
        selectedMonth.year === currentMonth.year &&
        selectedMonth.month === currentMonth.month;

    const birthDateLabel = formatDhakaDate(getBirthDate(), "MMMM d, yyyy");

    const ageUnits = [
        { label: "Years", value: age.years },
        { label: "Months", value: age.months },
        { label: "Days", value: age.days },
        { label: "Hours", value: age.hours },
        { label: "Minutes", value: age.minutes },
        { label: "Seconds", value: age.seconds },
    ];

    const statistics = [
        {
            label: "Total Days",
            value: stats.totalDays,
            icon: CalendarDays,
        },
        {
            label: "Total Hours",
            value: stats.totalHours,
            icon: Clock3,
        },
        {
            label: "Total Seconds",
            value: stats.totalSeconds,
            icon: Hourglass,
        },
    ];

    function navigateMonth(offset: number) {
        setSelectedMonth((current) =>
            getAdjacentCalendarMonth(current.year, current.month, offset),
        );
    }

    function goToCurrentMonth() {
        setSelectedMonth({
            year: currentMonth.year,
            month: currentMonth.month,
        });
    }

    return (
        <main className="min-h-screen bg-background px-4 py-6 sm:px-8 lg:px-12">
            <motion.div
                className="mx-auto max-w-6xl"
                variants={pageVariants}
                initial={reduceMotion ? "visible" : "hidden"}
                animate="visible"
            >
                {/* Header */}
                <motion.header
                    variants={sectionVariants}
                    className="flex items-center justify-between border-b border-border pb-6"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Hourglass size={21} />
                        </div>

                        <div>
                            <h1 className="text-lg font-semibold tracking-tight">
                                Life in Seconds
                            </h1>

                            <p className="text-xs text-muted-foreground">
                                Every second tells a story.
                            </p>
                        </div>
                    </div>

                    <div className="hidden text-right sm:block">
                        <p className="text-xs text-muted-foreground">
                            Your journey began
                        </p>

                        <p className="mt-1 text-sm font-medium">
                            {birthDateLabel}
                        </p>
                    </div>
                </motion.header>

                {/* Live Age Counter */}
                <motion.section
                    variants={sectionVariants}
                    className="py-12 text-center sm:py-16"
                >
                    <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                        Your life journey
                    </p>

                    <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Every moment counts.
                    </h2>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        {ageUnits.map((unit) => (
                            <motion.div
                                key={unit.label}
                                whileHover={
                                    reduceMotion
                                        ? undefined
                                        : { y: -4, scale: 1.02 }
                                }
                                transition={{ duration: 0.2 }}
                                className="rounded-xl border border-border bg-card px-3 py-6 transition-colors hover:border-primary/40"
                            >
                                <AnimatedNumber
                                    value={unit.value}
                                    label={`${unit.value} ${unit.label}`}
                                    className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-primary sm:text-4xl"
                                />

                                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    {unit.label}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <p className="mt-6 text-sm text-muted-foreground">
                        And the journey continues...
                    </p>
                </motion.section>

                {/* Lifetime Statistics */}
                <motion.section variants={sectionVariants} className="mb-12">
                    <div className="mb-5">
                        <h2 className="text-xl font-semibold">
                            Your lifetime in numbers
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            A little perspective on the time you've lived.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        {statistics.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.label}
                                    className="rounded-xl border border-border bg-card p-5"
                                >
                                    <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon size={19} />
                                    </div>

                                    <p className="text-sm text-muted-foreground">
                                        {stat.label}
                                    </p>

                                    <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">
                                        {numberFormatter.format(stat.value)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </motion.section>

                {/* Monthly Calendar */}
                <motion.section
                    variants={sectionVariants}
                    className="mb-12 rounded-xl border border-border bg-card p-5 sm:p-7"
                >
                    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-xl font-semibold">
                                Life calendar
                            </h2>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Every day is part of your story.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => navigateMonth(-1)}
                                aria-label="Previous month"
                                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            >
                                <ArrowLeft size={17} />
                            </button>

                            <span className="min-w-32 text-center text-sm font-medium">
                                {calendar.monthName}
                            </span>

                            <button
                                type="button"
                                onClick={() => navigateMonth(1)}
                                aria-label="Next month"
                                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            >
                                <ArrowRight size={17} />
                            </button>

                            <button
                                type="button"
                                onClick={goToCurrentMonth}
                                disabled={isCurrentMonth}
                                aria-label="Go to current month"
                                className="ml-1 rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <RotateCcw size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Calendar Legend */}
                    <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <span className="size-2.5 rounded-full bg-muted-foreground/40" />
                            Past
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="size-2.5 rounded-full bg-primary" />
                            Today
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="size-2.5 rounded-full border border-border bg-background" />
                            Future
                        </div>
                    </div>

                    {/* Weekday Labels */}
                    <div className="grid grid-cols-7 gap-2 text-center">
                        {weekdays.map((day) => (
                            <div
                                key={day}
                                className="py-2 text-xs font-medium text-muted-foreground"
                            >
                                {day}
                            </div>
                        ))}

                        {/* Calendar Days */}
                        {calendar.days.map((day, index) => {
                            if (day.status === "empty") {
                                return (
                                    <div
                                        key={`empty-${index}`}
                                        className="aspect-square"
                                        aria-hidden="true"
                                    />
                                );
                            }

                            const dayStyles = {
                                past: "text-muted-foreground line-through decoration-muted-foreground/70",
                                today: "bg-primary font-semibold text-primary-foreground shadow-[0_0_20px_rgba(167,139,250,0.15)]",
                                future: "text-foreground hover:bg-accent",
                                empty: "",
                            };

                            return (
                                <div
                                    key={day.dateKey}
                                    aria-current={
                                        day.status === "today"
                                            ? "date"
                                            : undefined
                                    }
                                    className={`flex aspect-square items-center justify-center rounded-lg text-sm transition-colors ${dayStyles[day.status]}`}
                                >
                                    {day.day}
                                </div>
                            );
                        })}
                    </div>
                </motion.section>

                {/* Footer */}
                <motion.footer
                    variants={sectionVariants}
                    className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row"
                >
                    <p>Life in Seconds — Make every second meaningful.</p>

                    <p className="flex items-center gap-1.5">
                        Made with
                        <Heart
                            size={12}
                            className="fill-primary text-primary"
                        />
                    </p>
                </motion.footer>
            </motion.div>
        </main>
    );
}

export default App;
