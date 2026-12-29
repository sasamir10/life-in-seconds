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

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { AnimatedNumber } from "@/components/counter/animated-number";

import { useLiveAge } from "@/hooks/use-live-age";
import { useLiveStatistics } from "@/hooks/use-live-statistics";

import {
    getAdjacentCalendarMonth,
    getCalendarMonthData,
    getCurrentCalendarMonth,
} from "@/lib/calendar-utils";

import { formatDhakaDate, getBirthDate } from "@/lib/date-utils";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const numberFormatter = new Intl.NumberFormat("en-US");

function App() {
    const age = useLiveAge();
    const stats = useLiveStatistics();

    const prefersReducedMotion = useReducedMotion();
    const reduceMotion = prefersReducedMotion ?? false;

    const [selectedMonth, setSelectedMonth] = useState(() => {
        const current = getCurrentCalendarMonth();

        return {
            year: current.year,
            month: current.month,
        };
    });

    const [calendarDirection, setCalendarDirection] = useState(0);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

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

    const calendarVariants = {
        enter: (direction: number) => ({
            opacity: reduceMotion ? 1 : 0,
            x: reduceMotion || direction === 0 ? 0 : direction > 0 ? 28 : -28,
        }),

        center: {
            opacity: 1,
            x: 0,
        },

        exit: (direction: number) => ({
            opacity: reduceMotion ? 1 : 0,
            x: reduceMotion || direction === 0 ? 0 : direction > 0 ? -28 : 28,
        }),
    };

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
        setCalendarDirection(offset);
        setSelectedDate(null);

        setSelectedMonth((current) =>
            getAdjacentCalendarMonth(current.year, current.month, offset),
        );
    }

    function goToCurrentMonth() {
        setCalendarDirection(0);
        setSelectedDate(null);

        setSelectedMonth({
            year: currentMonth.year,
            month: currentMonth.month,
        });
    }

    return (
        <main className="min-h-screen w-full bg-background px-4 py-5 sm:px-8 sm:py-6 lg:px-12">
            <motion.div
                className="mx-auto w-full min-w-0 max-w-6xl"
                variants={pageVariants}
                initial={reduceMotion ? "visible" : "hidden"}
                animate="visible"
            >
                {/* Header */}
                <motion.header
                    variants={sectionVariants}
                    className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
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

                    <div className="text-left sm:text-right">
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
                    className="py-10 text-center sm:py-16"
                >
                    <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                        Your life journey
                    </p>

                    <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:mb-10 sm:text-4xl">
                        Every moment counts.
                    </h2>

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
                        {ageUnits.map((unit) => (
                            <motion.div
                                key={unit.label}
                                whileHover={
                                    reduceMotion
                                        ? undefined
                                        : { y: -4, scale: 1.02 }
                                }
                                transition={{ duration: 0.2 }}
                                className="rounded-xl border border-border bg-card px-2 py-5 transition-colors hover:border-primary/40 sm:px-3 sm:py-6"
                            >
                                <AnimatedNumber
                                    value={unit.value}
                                    label={`${unit.value} ${unit.label}`}
                                    className="font-mono text-2xl font-semibold tabular-nums tracking-tight text-primary sm:text-3xl lg:text-4xl"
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

                    <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                        {statistics.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <motion.div
                                    key={stat.label}
                                    whileHover={
                                        reduceMotion
                                            ? undefined
                                            : { y: -4, scale: 1.02 }
                                    }
                                    transition={{ duration: 0.2 }}
                                    className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                                >
                                    <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon size={19} />
                                    </div>

                                    <p className="text-sm text-muted-foreground">
                                        {stat.label}
                                    </p>

                                    <p className="mt-2 font-mono text-xl font-semibold tabular-nums sm:text-2xl">
                                        {numberFormatter.format(stat.value)}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.section>

                {/* Monthly Calendar */}
                <motion.section
                    variants={sectionVariants}
                    className="mb-12 rounded-xl border border-border bg-card p-4 sm:p-7"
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

                        {/* Calendar Navigation */}
                        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start">
                            <motion.button
                                type="button"
                                onClick={() => navigateMonth(-1)}
                                aria-label="Previous month"
                                whileHover={
                                    reduceMotion ? undefined : { scale: 1.08 }
                                }
                                whileTap={
                                    reduceMotion ? undefined : { scale: 0.94 }
                                }
                                transition={{ duration: 0.15 }}
                                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            >
                                <ArrowLeft size={17} />
                            </motion.button>

                            {/* Animated Month Title */}
                            <span className="min-w-0 flex-1 text-center text-sm font-medium sm:min-w-32 sm:flex-none">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.span
                                        key={calendar.monthName}
                                        initial={
                                            reduceMotion
                                                ? false
                                                : { opacity: 0, y: 6 }
                                        }
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={
                                            reduceMotion
                                                ? { opacity: 1 }
                                                : { opacity: 0, y: -6 }
                                        }
                                        transition={{
                                            duration: reduceMotion ? 0 : 0.18,
                                        }}
                                        className="inline-block"
                                    >
                                        {calendar.monthName}
                                    </motion.span>
                                </AnimatePresence>
                            </span>

                            <motion.button
                                type="button"
                                onClick={() => navigateMonth(1)}
                                aria-label="Next month"
                                whileHover={
                                    reduceMotion ? undefined : { scale: 1.08 }
                                }
                                whileTap={
                                    reduceMotion ? undefined : { scale: 0.94 }
                                }
                                transition={{ duration: 0.15 }}
                                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            >
                                <ArrowRight size={17} />
                            </motion.button>

                            <motion.button
                                type="button"
                                onClick={goToCurrentMonth}
                                disabled={isCurrentMonth}
                                aria-label="Go to current month"
                                whileHover={
                                    reduceMotion || isCurrentMonth
                                        ? undefined
                                        : { scale: 1.08 }
                                }
                                whileTap={
                                    reduceMotion || isCurrentMonth
                                        ? undefined
                                        : { scale: 0.94 }
                                }
                                transition={{ duration: 0.15 }}
                                className="ml-1 rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <RotateCcw size={16} />
                            </motion.button>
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

                    {/* Animated Calendar Grid */}
                    <AnimatePresence
                        mode="wait"
                        initial={false}
                        custom={calendarDirection}
                    >
                        <motion.div
                            key={`${calendar.year}-${calendar.month}`}
                            custom={calendarDirection}
                            variants={calendarVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                duration: reduceMotion ? 0 : 0.24,
                                ease: "easeInOut",
                            }}
                            className="grid grid-cols-7 gap-1 text-center sm:gap-2"
                        >
                            {/* Weekday Labels */}
                            {weekdays.map((day) => (
                                <div
                                    key={day}
                                    className="py-1.5 text-[11px] font-medium text-muted-foreground sm:py-2 sm:text-xs"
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

                                const isSelected = selectedDate === day.dateKey;

                                const dayStyles = {
                                    past: "text-muted-foreground line-through decoration-muted-foreground/70",
                                    today: "bg-primary font-semibold text-primary-foreground shadow-[0_0_20px_rgba(167,139,250,0.15)]",
                                    future: "text-foreground hover:bg-accent",
                                    empty: "",
                                };

                                return (
                                    <motion.button
                                        key={day.dateKey}
                                        type="button"
                                        onClick={() =>
                                            setSelectedDate(day.dateKey)
                                        }
                                        aria-label={`${day.dateKey}, ${day.status}`}
                                        aria-current={
                                            day.status === "today"
                                                ? "date"
                                                : undefined
                                        }
                                        aria-pressed={isSelected}
                                        whileHover={
                                            reduceMotion
                                                ? undefined
                                                : { scale: 1.05 }
                                        }
                                        whileTap={
                                            reduceMotion
                                                ? undefined
                                                : { scale: 0.94 }
                                        }
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 24,
                                        }}
                                        className={`flex aspect-square w-full items-center justify-center rounded-lg text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm ${
                                            dayStyles[day.status]
                                        } ${
                                            isSelected
                                                ? "ring-2 ring-primary ring-offset-2 ring-offset-card"
                                                : ""
                                        }`}
                                    >
                                        {day.day}
                                    </motion.button>
                                );
                            })}
                        </motion.div>
                    </AnimatePresence>
                </motion.section>

                {/* Footer */}
                <motion.footer
                    variants={sectionVariants}
                    className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-center text-xs text-muted-foreground sm:flex-row sm:text-left"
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
