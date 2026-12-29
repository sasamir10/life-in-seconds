import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface AnimatedNumberProps {
    value: number;
    label?: string;
    minDigits?: number;
    className?: string;
}

export function AnimatedNumber({
    value,
    label,
    minDigits = 2,
    className = "",
}: AnimatedNumberProps) {
    const prefersReducedMotion = useReducedMotion();
    const reduceMotion = prefersReducedMotion ?? false;

    const digits = String(Math.max(0, Math.floor(value)))
        .padStart(minDigits, "0")
        .split("");

    return (
        <span
            role="timer"
            aria-label={label ?? String(value)}
            aria-live="off"
            className={`inline-flex items-center leading-none ${className}`}
        >
            {digits.map((digit, index) => (
                <span
                    key={index}
                    aria-hidden="true"
                    className="relative inline-flex h-[1.15em] min-w-[0.62em] items-center justify-center overflow-hidden align-bottom"
                >
                    <AnimatePresence initial={false}>
                        <motion.span
                            key={digit}
                            initial={
                                reduceMotion
                                    ? { y: 0, opacity: 1 }
                                    : {
                                          y: "110%",
                                          opacity: 0,
                                          filter: "blur(4px)",
                                      }
                            }
                            animate={{
                                y: "0%",
                                opacity: 1,
                                filter: "blur(0px)",
                            }}
                            exit={
                                reduceMotion
                                    ? { y: 0, opacity: 0 }
                                    : {
                                          y: "-110%",
                                          opacity: 0,
                                          filter: "blur(4px)",
                                      }
                            }
                            transition={
                                reduceMotion
                                    ? { duration: 0 }
                                    : {
                                          type: "spring",
                                          stiffness: 320,
                                          damping: 30,
                                          mass: 0.45,
                                      }
                            }
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            {digit}
                        </motion.span>
                    </AnimatePresence>
                </span>
            ))}
        </span>
    );
}
