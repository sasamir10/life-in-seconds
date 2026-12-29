import { useEffect, useState } from "react";

import {
    calculateLifetimeStats,
    type LifetimeStats,
} from "@/lib/statistics-utils";

export function useLiveStatistics(): LifetimeStats {
    const [stats, setStats] = useState<LifetimeStats>(() =>
        calculateLifetimeStats(),
    );

    useEffect(() => {
        const updateStats = () => {
            setStats(calculateLifetimeStats(new Date()));
        };

        updateStats();

        const intervalId = window.setInterval(updateStats, 1000);

        return () => {
            window.clearInterval(intervalId);
        };
    }, []);

    return stats;
}
