import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Clock3,
    Heart,
    Hourglass,
} from "lucide-react";

const ageUnits = [
    { label: "Years", value: "26" },
    { label: "Months", value: "04" },
    { label: "Days", value: "12" },
    { label: "Hours", value: "08" },
    { label: "Minutes", value: "32" },
    { label: "Seconds", value: "45" },
];

const statistics = [
    { label: "Total Days", value: "9,500+", icon: CalendarDays },
    { label: "Total Hours", value: "228,012+", icon: Clock3 },
    { label: "Total Seconds", value: "820M+", icon: Hourglass },
];

const calendarDays = [
    null,
    null,
    null,
    null,
    null,
    null,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
];

function App() {
    return (
        <main className="min-h-screen bg-background px-4 py-6 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <header className="flex items-center justify-between border-b border-border pb-6">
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
                            December 29, 2000
                        </p>
                    </div>
                </header>

                {/* Main Counter */}
                <section className="py-12 text-center sm:py-16">
                    <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                        Your life journey
                    </p>

                    <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Every moment counts.
                    </h2>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        {ageUnits.map((unit) => (
                            <div
                                key={unit.label}
                                className="rounded-xl border border-border bg-card px-3 py-6 transition-colors hover:border-primary/40"
                            >
                                <p className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-primary sm:text-4xl">
                                    {unit.value}
                                </p>
                                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    {unit.label}
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="mt-6 text-sm text-muted-foreground">
                        And the journey continues...
                    </p>
                </section>

                {/* Life Statistics */}
                <section className="mb-12">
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
                                        {stat.value}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Calendar */}
                <section className="mb-12 rounded-xl border border-border bg-card p-5 sm:p-7">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-semibold">
                                Life calendar
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Every day is part of your story.
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                                <ArrowLeft size={17} />
                            </button>
                            <span className="text-sm font-medium">
                                December 2026
                            </span>
                            <button className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                                <ArrowRight size={17} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-2 text-center">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                            (day) => (
                                <div
                                    key={day}
                                    className="py-2 text-xs font-medium text-muted-foreground"
                                >
                                    {day}
                                </div>
                            ),
                        )}

                        {calendarDays.map((day, index) => (
                            <div
                                key={index}
                                className={`flex aspect-square items-center justify-center rounded-lg text-sm ${
                                    day === 29
                                        ? "bg-primary font-semibold text-primary-foreground"
                                        : day && day < 29
                                          ? "text-muted-foreground line-through"
                                          : day
                                            ? "text-foreground"
                                            : ""
                                }`}
                            >
                                {day}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Footer */}
                <footer className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
                    <p>Life in Seconds — Make every second meaningful.</p>
                    <p className="flex items-center gap-1.5">
                        Made with{" "}
                        <Heart
                            size={12}
                            className="fill-primary text-primary"
                        />
                    </p>
                </footer>
            </div>
        </main>
    );
}

export default App;
