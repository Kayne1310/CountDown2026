'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

interface CountdownTimerProps {
    targetDate: string;
    onComplete: () => void;
}

const CountdownTimer = ({ targetDate, onComplete }: CountdownTimerProps) => {
    const calculateTimeLeft = (): TimeLeft => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft: TimeLeft = {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
        };

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        } else {
            // Trigger complete immediately if time is passed
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const timer = setInterval(() => {
            const newTimeLeft = calculateTimeLeft();
            setTimeLeft(newTimeLeft);

            if (
                newTimeLeft.days === 0 &&
                newTimeLeft.hours === 0 &&
                newTimeLeft.minutes === 0 &&
                newTimeLeft.seconds === 0
            ) {
                if (+new Date(targetDate) - +new Date() <= 0) {
                    onComplete();
                    clearInterval(timer);
                }
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate, onComplete]);

    // Prevent hydration mismatch
    if (!mounted) return null;

    const timeUnits = [
        { label: 'Ngày', value: timeLeft.days },
        { label: 'Giờ', value: timeLeft.hours },
        { label: 'Phút', value: timeLeft.minutes },
        { label: 'Giây', value: timeLeft.seconds },
    ];

    return (
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            {timeUnits.map((unit, index) => (
                <motion.div
                    key={unit.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex flex-col items-center"
                >
                    <div className="relative flex h-24 w-24 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
                        <span className="text-4xl sm:text-6xl font-bold text-white drop-shadow-lg tabular-nums">
                            {formatTime(unit.value)}
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-gray-300 uppercase tracking-widest mt-2">{unit.label}</span>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

const formatTime = (time: number) => {
    return String(time).padStart(2, '0');
};

export default CountdownTimer;
