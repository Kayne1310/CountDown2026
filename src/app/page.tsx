'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import Fireworks from '@/components/Fireworks';
import MusicPlayer from '@/components/MusicPlayer';
import Scene3D from '@/components/Scene3D';
import SurveyModal from '@/components/SurveyModal';

const SLIDES = [
  { id: 'intro', title: 'Chiêm Nghiệm' },
  { id: 'countdown', title: 'Thời Khắc' },
  { id: 'mystery', title: 'Bí Ẩn' }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [showSurvey, setShowSurvey] = useState(false);
  const [isCelebration, setIsCelebration] = useState(false);
  const [showGiftBoxDelayed, setShowGiftBoxDelayed] = useState(false);

  // Navigation State
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const touchStart = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  // Target Date: Feb 17, 2026
  const TARGET_DATE = '2026-02-17T00:00:00';

  useEffect(() => {
    // Mobile check
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const timer = setInterval(() => {
      const diff = +new Date(TARGET_DATE) - +new Date();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        // Happy New Year!
        setIsCelebration(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      }
    }, 1000);
    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Delay GiftBox appearance on Slide 3
  useEffect(() => {
    if (currentSlide === 2 && !isCelebration) { // Only show if not yet won
      const timer = setTimeout(() => {
        setShowGiftBoxDelayed(true);
      }, 2500); // 2.5s delay for text to be read
      return () => clearTimeout(timer);
    } else {
      setShowGiftBoxDelayed(false);
    }
  }, [currentSlide, isCelebration]);

  // --- Scroll & Swipe Logic ---
  const handleScroll = (direction: 'up' | 'down') => {
    if (isScrolling) return;

    setIsScrolling(true);
    setCurrentSlide(prev => {
      if (direction === 'down' && prev < SLIDES.length - 1) return prev + 1;
      if (direction === 'up' && prev > 0) return prev - 1;
      return prev;
    });

    setTimeout(() => setIsScrolling(false), 1500); // Increased Cooldown to avoid skipping
  };

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      // Increased threshold to avoid accidental tiny scrolls
      if (Math.abs(e.deltaY) > 50) {
        handleScroll(e.deltaY > 0 ? 'down' : 'up');
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;
      if (Math.abs(diff) > 50) {
        handleScroll(diff > 0 ? 'down' : 'up');
      }
    };

    window.addEventListener('wheel', onWheel);
    window.addEventListener('touchstart', onTouchStart);
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [isScrolling]); // Re-bind when scrolling state changes slightly inefficient but safe

  const format = (n: number) => String(n).padStart(2, '0');

  return (
    <main
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black text-white font-sans selection:bg-pink-500/30 pointer-events-none"
    >
      {/* Immersive Background (pointer-events-auto wrapper is inside Scene3D or we assume Scene3D canvas catches events) */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <Scene3D
          showGiftBox={showGiftBoxDelayed}
          onGiftClick={() => setShowSurvey(true)}
          isMobile={isMobile}
        />
      </div>

      <div className="pointer-events-auto">
        <Fireworks isActive={isCelebration} />
        <MusicPlayer />

        {/* Survey Modal */}
        <SurveyModal
          isOpen={showSurvey}
          onClose={() => setShowSurvey(false)}
          onSuccess={() => setIsCelebration(true)}
        />
      </div>

      {/* Slide Navigation Dots */}
      <div className="fixed right-6 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-4 pointer-events-auto">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 w-3 rounded-full transition-all duration-500 
              ${currentSlide === index ? 'bg-pink-500 scale-125 shadow-[0_0_10px_#ec4899]' : 'bg-white/20 hover:bg-white/50'}`}
          />
        ))}
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -50, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center select-none pointer-events-none"
        >
          {/* SLIDE 1: INTRO */}
          {currentSlide === 0 && (
            <div className="max-w-2xl px-4 pointer-events-auto">
              <p className="mb-6 text-sm md:text-base uppercase tracking-[0.3em] text-pink-400 font-bold">Khởi đầu mới</p>
              <h1 className="mb-8 text-3xl md:text-6xl font-light leading-snug text-white">
                "Năm mới đến rồi,<br />
                <span className="text-pink-300 font-normal">hãy để yêu thương dẫn lối.</span>"
              </h1>
              <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-pink-500/50 to-transparent" />
              <p className="mt-8 text-zinc-500 animate-bounce text-sm">Cuộn xuống để tiếp tục</p>
            </div>
          )}

          {/* SLIDE 2: COUNTDOWN */}
          {currentSlide === 1 && (
            <div className="pointer-events-auto">
              <p className="mb-10 text-base md:text-lg uppercase tracking-[0.5em] text-zinc-400">Đếm ngược tới Tết Bính Ngọ</p>
              <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
                {[
                  { label: 'Ngày', value: timeLeft.days },
                  { label: 'Giờ', value: timeLeft.hours },
                  { label: 'Phút', value: timeLeft.minutes },
                  { label: 'Giây', value: timeLeft.seconds },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center group">
                    <span className="text-5xl md:text-8xl font-thin tracking-tighter tabular-nums text-white drop-shadow-[0_0_20px_rgba(236,72,153,0.4)] group-hover:scale-110 transition-transform duration-300">
                      {format(item.value)}
                    </span>
                    <span className="mt-4 text-xs md:text-sm font-bold uppercase tracking-widest text-zinc-500 group-hover:text-pink-400 transition-colors">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 3: MYSTERY (Interactive) - REVISED */}
          {currentSlide === 2 && (
            <div className="relative h-full w-full flex flex-col items-center justify-start pt-32 md:justify-center md:pt-0 pointer-events-none">

              <div className="pointer-events-auto z-10 backdrop-blur-sm bg-black/30 p-6 rounded-2xl border border-white/5">
                {isCelebration ? (
                  <div className="animate-fade-in">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400 drop-shadow-sm animate-pulse">
                      Chúc Bạn<br />Năm Mới Vui Vẻ!
                    </h2>
                    <p className="text-xl text-white/80">
                      Cảm ơn bạn đã chia sẻ điều ước nhé! ❤️
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500 drop-shadow-sm">
                      Món Quà Bí Mật
                    </h2>
                    <p className="text-lg md:text-2xl text-zinc-300 max-w-lg mx-auto leading-relaxed">
                      Có một <span className="text-yellow-400 font-bold">Hộp Quà</span> đang bay lơ lửng đâu đó.<br />
                      Hãy tìm và <span className="underline decoration-pink-500 decoration-2 underline-offset-4 pointer-events-auto cursor-pointer" onClick={() => setShowSurvey(true)}>chạm vào nó</span> để nhận lì xì nhé!
                    </p>

                    <p className="mt-8 text-sm text-zinc-500 italic animate-pulse">
                      (Gợi ý: Nó màu đỏ và vàng, ngay giữa màn hình đó!)
                    </p>
                  </>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Navigation Hint */}
      {currentSlide < SLIDES.length - 1 && (
        <button
          onClick={() => handleScroll('down')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce p-4 text-white/30 hover:text-white transition-colors pointer-events-auto"
        >
          <ChevronDown size={32} />
        </button>
      )}
    </main>
  );
}
