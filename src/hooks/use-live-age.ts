import { useEffect, useState } from "react";

import type { AgeBreakdown } from "@/lib/age-utils";
import { calculateAge } from "@/lib/age-utils";

export function useLiveAge(): AgeBreakdown {
    const [age, setAge] = useState<AgeBreakdown>(() => calculateAge());

    useEffect(() => {
        // Recalculate age using the current time.
        const updateAge = () => {
            setAge(calculateAge(new Date()));
        };

        // Update immediately when the effect runs.
        updateAge();

        // Update the age every second.
        const intervalId = window.setInterval(updateAge, 1000);

        // Clean up the interval when the component unmounts.
        return () => {
            window.clearInterval(intervalId);
        };
    }, []);

    return age;
}
