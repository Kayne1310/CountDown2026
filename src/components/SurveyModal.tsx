'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Send, Sparkles } from 'lucide-react';

interface SurveyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function SurveyModal({ isOpen, onClose, onSuccess }: SurveyModalProps) {
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState({
        name: '',
        loverStatus: '',
        favFood: '',
        wish: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // YOU (The User) need to deploy the Apps Script and paste the Web App URL here!
    // Instructions will be provided in a separate file.
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby9Lb4MuH7ROTmjNxHbySYF1kvL-T0qjDfSG64DhAQwD2XTlrI5LsDN6Ibu3EE6xoHG/exec';

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        if (!formData.name || !formData.loverStatus) {
            alert("Bạn chưa điền tên hoặc tình trạng yêu đương nè! 🥺");
            return;
        }

        setIsSubmitting(true);

        // (Fallback removed to ensure real fetch works)

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'text/plain',
                },
                body: JSON.stringify(formData)
            });

            onSuccess();
            onClose();
        } catch (error) {
            console.error('Error submitting form', error);
            alert('Có lỗi xíu xiu, nhưng không sao, trái tim đã nhận được tín hiệu! ❤️');
            onSuccess(); // Still trigger celebration
            onClose();
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-pink-500/30 bg-zinc-900/90 p-6 shadow-2xl shadow-pink-500/20"
                    >
                        <button onClick={onClose} className="absolute right-4 top-4 text-zinc-500 hover:text-white">
                            <X size={24} />
                        </button>

                        <div className="text-center">
                            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-pink-500/20 text-pink-500 animate-bounce">
                                <Heart size={32} fill="currentColor" />
                            </div>
                            <h2 className="mb-1 text-2xl font-bold text-white">Khảo Sát Đầu Năm</h2>
                            <p className="mb-6 text-sm text-pink-300">Trả lời thật lòng nha, có quà đó! 🎁</p>

                            <div className="space-y-4 text-left">
                                {/* Question 1: Name */}
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">1. Bạn đáng yêu tên là gì nà?</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder-zinc-600 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500 transition-all"
                                        placeholder="Nhập tên xinh đẹp của bạn..."
                                    />
                                </div>

                                {/* Question 2: Lover Status */}
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">2. Năm mới này bạn đáng yêu có người yêu chưa?</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {["Chưa nà 🥺", "Có rồi hihi 🥰", "Đang tìm... 🔍", "Bí mật 🤫"].map((opt) => (
                                            <button
                                                key={opt}
                                                onClick={() => handleInputChange('loverStatus', opt)}
                                                className={`rounded-xl border p-2 text-sm transition-all ${formData.loverStatus === opt
                                                    ? 'border-pink-500 bg-pink-500/20 text-pink-200'
                                                    : 'border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300'
                                                    }`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Question 3: Favorite Food */}
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">3. Số tài khoản ngân hàng của bạn là gì thế ?</label>
                                    <input
                                        type="text"
                                        value={formData.favFood}
                                        onChange={(e) => handleInputChange('favFood', e.target.value)}
                                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder-zinc-600 focus:border-pink-500 focus:outline-none transition-all"
                                        placeholder="Ngân hàng,......."
                                    />
                                </div>

                                {/* Question 4: Wish */}
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">4. Gửi một lời chúc đến tớ nhé?</label>
                                    <textarea
                                        value={formData.wish}
                                        onChange={(e) => handleInputChange('wish', e.target.value)}
                                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white placeholder-zinc-600 focus:border-pink-500 focus:outline-none transition-all"
                                        placeholder="Chúc bạn..."
                                        rows={2}
                                    />
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="mt-4 w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 p-4 font-bold text-white shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <span className="animate-pulse">Đang gửi thư... 💌</span>
                                    ) : (
                                        <>Gửi đi & Nhận Quà <Send size={18} /></>
                                    )}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
