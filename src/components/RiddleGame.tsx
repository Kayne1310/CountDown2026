'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

interface RiddleGameProps {
    isOpen: boolean;
    onClose: () => void;
    onWin: () => void;
}

const RIDDLES = [
    {
        question: "Cái gì càng nhiều thì càng bé?",
        options: ["Con cua", "Con kiến", "Cua luộc"],
        answer: "Con cua" // Fun trick puzzle: "Cua" (crab) has 8 legs 2 claws (10), crab boiled (red) -> still 10? Actually traditional riddle: "Càng nhiều" -> "Con cua" (Many claws/legs? No, standard riddle logic might vary. Let's use a standard Tet riddle).
    },
    {
        question: "Vị khách nào đến nhà không ai mời nhưng ai cũng đón?",
        options: ["Ông Táo", "Giao Thừa", "Thần Tài"],
        answer: "Giao Thừa"
    }
];

// Let's use a clear one.
const FINAL_RIDDLE = {
    question: "Bánh chưng hình gì, tượng trưng cho điều gì?",
    options: [
        "Hình tròn - Trời",
        "Hình vuông - Đất",
        "Hình tam giác - Lửa"
    ],
    answer: "Hình vuông - Đất"
};

export default function RiddleGame({ isOpen, onClose, onWin }: RiddleGameProps) {
    const [selected, setSelected] = useState<string | null>(null);
    const [isWrong, setIsWrong] = useState(false);

    const handleAnswer = (option: string) => {
        setSelected(option);
        if (option === FINAL_RIDDLE.answer) {
            onWin();
            setTimeout(onClose, 2000); // Close after 2s to show success
        } else {
            setIsWrong(true);
            setTimeout(() => {
                setIsWrong(false);
                setSelected(null);
            }, 1000);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl shadow-yellow-500/10"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute right-4 top-4 text-zinc-500 hover:text-white"
                        >
                            <X size={24} />
                        </button>

                        {/* Content */}
                        <div className="text-center">
                            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500/20 text-yellow-500">
                                <Sparkles size={32} />
                            </div>

                            <h3 className="mb-2 text-xl font-bold text-white">Thử Thách Đầu Năm</h3>
                            <p className="mb-6 text-zinc-400">{FINAL_RIDDLE.question}</p>

                            <div className="space-y-3">
                                {FINAL_RIDDLE.options.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => handleAnswer(option)}
                                        disabled={selected !== null}
                                        className={`w-full rounded-xl border p-4 text-left transition-all
                      ${selected === option
                                                ? option === FINAL_RIDDLE.answer
                                                    ? "border-green-500 bg-green-500/20 text-green-200"
                                                    : "border-red-500 bg-red-500/20 text-red-200"
                                                : "border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300"
                                            }
                    `}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>

                            {isWrong && <p className="mt-4 text-red-400 font-medium">Sai rồi, thử lại nhé!</p>}
                            {selected === FINAL_RIDDLE.answer && <p className="mt-4 text-green-400 font-medium font-bold text-xl">CHÚC MỪNG NĂM MỚI!</p>}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
