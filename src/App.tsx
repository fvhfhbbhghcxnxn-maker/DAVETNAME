import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Volume2, VolumeX, Music } from 'lucide-react';

// Floating Music Notes Component
const FloatingNotes = () => {
  const notes = ['♪', '♫', '♬', '♩'];
  return (
    <div className="fixed inset-0 pointer-events-none z-[80] overflow-hidden">
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: '110vh', 
            x: `${Math.random() * 100}vw`,
            rotate: 0 
          }}
          animate={{ 
            opacity: [0, 0.5, 0], 
            y: '-10vh',
            rotate: 360,
            x: `${(Math.random() * 100) + (Math.random() * 20 - 10)}vw`
          }}
          transition={{ 
            duration: 5 + Math.random() * 5, 
            repeat: Infinity, 
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute text-[#d4af37]/40 text-2xl font-serif"
        >
          {notes[i % notes.length]}
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const [stage, setStage] = useState(0); // 0: Names, 1: Envelope Arrival, 2: Opening/Open
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const ambientAudio = useRef<HTMLAudioElement | null>(null);
  const sfxOpen = useRef<HTMLAudioElement | null>(null);
  const sfxReveal = useRef<HTMLAudioElement | null>(null);

  // Initialize Sound
  useEffect(() => {
    sfxOpen.current = new Audio('https://www.soundjay.com/misc/sounds/paper-rustle-1.mp3');
    sfxReveal.current = new Audio('https://www.soundjay.com/magic/sounds/magic-chime-01.mp3');

    const handleError = (e: Event) => {
      console.warn('Audio failed to load:', (e.target as HTMLAudioElement).src);
    };

    sfxOpen.current.addEventListener('error', handleError);
    sfxReveal.current.addEventListener('error', handleError);

    return () => {
      sfxOpen.current?.removeEventListener('error', handleError);
      sfxReveal.current?.removeEventListener('error', handleError);
    };
  }, []);

  // Transition from Stage 0 to Stage 1
  useEffect(() => {
    if (stage === 0) {
      const timer = setTimeout(() => setStage(1), 3500);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  // Handling SFX (Ambient is now handled by Vocaroo iframe for reliability)
  const toggleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      if (!isMuted) {
        sfxOpen.current?.play().catch(() => {});
        setTimeout(() => sfxReveal.current?.play().catch(() => {}), 500);
      }
      setTimeout(() => setStage(2), 600);
    } else {
      setIsOpen(false);
      if (!isMuted) sfxOpen.current?.play().catch(() => {});
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden font-serif bg-black text-white">
      
      {/* Static Guest Label */}
      <div className="fixed top-6 left-6 z-[100] flex items-center gap-3 px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-2xl">
        <div className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
        <span className="text-xs tracking-[3px] uppercase font-bold text-white/90">
          GELENLER : 300+
        </span>
      </div>

      {/* Hidden Vocaroo Player - Controlled by isMuted state */}
      {!isMuted && (
        <div className="fixed opacity-0 pointer-events-none">
          <iframe 
            width="1" 
            height="1"
            src="https://vocaroo.com/embed/15xvbZwO1O2k?autoplay=1"
            frameBorder="0"
            allow="autoplay"
          />
        </div>
      )}

      {/* Music Note Effects */}
      {!isMuted && <FloatingNotes />}

      {/* Sound Toggle Button */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-6 right-6 z-[110] p-4 bg-black/40 backdrop-blur-xl rounded-full border border-white/20 hover:border-[#d4af37]/50 transition-all text-white shadow-[0_0_20px_rgba(0,0,0,0.5)] group"
        title={isMuted ? "Səsi Aç" : "Səsi Bağla"}
      >
        <div className="relative">
          {isMuted ? (
            <VolumeX size={24} className="text-gray-400" />
          ) : (
            <>
              <Volume2 size={24} className="text-[#d4af37] animate-pulse" />
              <motion.div 
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-[#d4af37] rounded-full -z-10"
              />
            </>
          )}
        </div>
      </motion.button>
      {/* BACKGROUND 1: Initial backdrop */}
      <AnimatePresence>
        {stage < 2 && (
          <motion.div 
            key="bg1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0 bg-center bg-cover"
            style={{ backgroundImage: 'url("https://r.resimlink.com/HQ48U0s.png")' }}
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-0 z-[1] bg-black/40 backdrop-blur-[1px]" />

      {/* BACKGROUND 2: The New Romantic Background with Heart Action */}
      <AnimatePresence>
        {stage === 2 && (
          <motion.div 
            key="bg2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 z-[2]"
          >
            <div 
              className="absolute inset-0 opacity-90 bg-center bg-cover"
              style={{ backgroundImage: 'url("https://i.ibb.co/3mDKVRjD/1778181652082-edit-495688835915621.png")' }}
            />
            {/* Dark Blur Overlay from user template */}
            <div className="absolute inset-0 z-10 bg-black/35 backdrop-blur-[2px]" />
            
            {/* Pulsing Neon Heart - Implementation of user HTML */}
            <div className="absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
              <motion.div 
                animate={{ rotate: -45, scale: [1, 1.08, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-[200px] h-[200px] bg-[#ff2d75] shadow-[0_0_40px_#ff2d75,0_0_100px_#ff2d75] opacity-20 hidden md:block"
              >
                <div className="absolute top-[-100px] left-0 w-[200px] h-[200px] bg-[#ff2d75] rounded-full" />
                <div className="absolute left-[100px] top-0 w-[200px] h-[200px] bg-[#ff2d75] rounded-full" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Golden Aura/Particles around the main element */}
      <div className="absolute inset-0 z-[5] pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 0.8, 0],
              scale: [0, 1.2, 0],
              y: [0, (Math.random() - 0.5) * 400],
              x: [0, (Math.random() - 0.5) * 400]
            }}
            transition={{ 
              duration: 2 + Math.random() * 3, 
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            style={{ 
              left: '50%',
              top: '50%',
              backgroundColor: '#d4af37'
            }}
            className="w-1 h-1 md:w-2 md:h-2 rounded-full blur-[2px] absolute shadow-[0_0_10px_#d4af37]"
          />
        ))}
        {/* Rotating Golden Loop Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-[#d4af37]/10 rounded-full hidden md:block"
        />
      </div>

      <main className="relative z-30 w-full max-w-sm md:max-w-xl px-4 flex flex-col items-center justify-center">
        
        {/* STAGE 0: Opening Names */}
        <AnimatePresence>
          {stage === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              transition={{ duration: 1.5 }}
              className="text-center space-y-6"
            >
              <motion.h1 
                className="text-5xl md:text-8xl font-bold tracking-[0.2em] uppercase leading-tight text-white"
                style={{ textShadow: '0 0 20px rgba(255,255,255,0.5)' }}
              >
                Cahangir <br/> & <br/> Gülüsdan
              </motion.h1>
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto" />
              <p className="text-sm md:text-base tracking-[8px] opacity-70 font-light italic uppercase">Məhəbbətin Təntənəsi</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* STAGE 1 & 2: Envelope & Detailed Invitation */}
        {stage >= 1 && (
          <div className="w-full relative flex flex-col items-center max-w-md mx-auto">
            
            {/* Envelope Section */}
            <AnimatePresence>
              {!isOpen && (
                <motion.div 
                  initial={{ y: 500, scale: 0.8, opacity: 0 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.5, y: 100, filter: 'blur(10px)' }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative w-full aspect-[4/3] bg-[#fdfaf5] shadow-[0_40px_80px_rgba(0,0,0,0.7)] rounded-sm cursor-pointer z-20 group"
                  onClick={toggleOpen}
                >
                  <div className="absolute inset-0 bg-[#f8f5f0]" style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%, 100% 0, 50% 45%)' }} />
                  <div className="absolute inset-0 z-10 bg-[#fefefe]" style={{ clipPath: 'polygon(0 0, 50% 45%, 0 100%)' }} />
                  <div className="absolute inset-0 z-10 bg-[#fefefe]" style={{ clipPath: 'polygon(100% 0, 50% 45%, 100% 100%)' }} />
                  <div className="absolute inset-0 z-20 bg-[#f9f9f9] border-t border-gray-100 shadow-inner" style={{ clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)' }} />

                  <div className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none">
                    <div className="text-3xl md:text-5xl font-bold text-[#b8860b] tracking-[0.4em] drop-shadow-md brightness-110">
                      C & G
                    </div>
                    <div className="mt-2 text-[10px] tracking-[6px] text-gray-500 uppercase font-light">09.05.2026</div>
                  </div>

                  <motion.div
                    className="absolute inset-0 z-40 bg-[#fdfaf5] border-b border-gray-100"
                    style={{ transformOrigin: "top", clipPath: 'polygon(0 0, 100% 0, 50% 45%)' }}
                  />
                  
                  <div className="absolute -bottom-12 left-0 w-full text-center text-white/40 text-[9px] tracking-[5px] uppercase animate-pulse">
                    Toxun və Aç
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Noble Modal/Invitation Card */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ y: 200, scale: 0.7, opacity: 0, rotateY: 90 }}
                  animate={{ y: 0, scale: 1, opacity: 1, rotateY: 0 }}
                  exit={{ y: 200, scale: 0.7, opacity: 0, rotateY: -90 }}
                  transition={{ type: "spring", stiffness: 50, damping: 15 }}
                  className="w-full bg-[#fdfaf5] text-gray-900 shadow-[0_50px_100px_rgba(0,0,0,0.6)] border border-[#d4af37]/30 flex flex-col items-center relative z-50 rounded-sm overflow-hidden"
                  onClick={toggleOpen}
                >
                  {/* Subtle Texture Overlay */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/paper-fibers.png")' }} />
                  
                  {/* Chic Gold Frame */}
                  <div className="absolute inset-4 border border-[#d4af37]/20" />
                  <div className="absolute inset-2 border-[0.5px] border-[#d4af37]/10" />

                  {/* Corners */}
                  <div className="absolute top-[-20px] left-[-20px] w-16 h-16 bg-[#d4af37] rotate-45" />
                  <div className="absolute top-[-20px] right-[-20px] w-16 h-16 bg-[#d4af37] rotate-45" />
                  <div className="absolute bottom-[-20px] left-[-20px] w-16 h-16 bg-[#d4af37] rotate-45" />
                  <div className="absolute bottom-[-20px] right-[-20px] w-16 h-16 bg-[#d4af37] rotate-45" />

                  <div className="relative w-full text-center p-10 md:p-14 space-y-8 z-10">
                    <div className="space-y-4">
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-4xl md:text-6xl font-serif text-[#b8860b] italic font-light"
                      >
                        Dəvətnamə
                      </motion.div>
                      <div className="flex items-center justify-center gap-4">
                        <div className="w-8 h-[0.5px] bg-[#d4af37]" />
                        <Heart size={14} className="text-[#d4af37] fill-[#d4af37]" />
                        <div className="w-8 h-[0.5px] bg-[#d4af37]" />
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <h2 className="text-3xl md:text-5xl font-playfair font-bold tracking-[0.05em] text-gray-800 italic">Cahangir</h2>
                        <div className="text-base text-[#b8860b] italic font-light">&</div>
                        <h2 className="text-3xl md:text-5xl font-playfair font-bold tracking-[0.05em] text-gray-800 italic">Gülüsdan</h2>
                      </div>
                      
                      <div className="space-y-4 text-sm md:text-lg text-gray-700 leading-relaxed font-medium italic px-4">
                        <p>Sizi böyük məmnuniyyət hissi ilə</p>
                        <p>Toy günümüzün sevincini bizimlə</p>
                        <p>Bölüşməyə dəvət edirik!</p>
                      </div>

                      <div className="pt-6 grid grid-cols-2 gap-4 border-t border-b border-[#d4af37]/20 py-6 max-w-xs mx-auto">
                        <div className="text-center">
                          <p className="text-[10px] text-[#b8860b] uppercase tracking-widest mb-1">Tarix</p>
                          <p className="text-lg font-bold text-gray-800">09 May</p>
                          <p className="text-[10px] opacity-60">2026</p>
                        </div>
                        <div className="text-center border-l border-[#d4af37]/20">
                          <p className="text-[10px] text-[#b8860b] uppercase tracking-widest mb-1">Saat</p>
                          <p className="text-lg font-bold text-gray-800">13:00</p>
                        </div>
                      </div>

                      <div className="pt-4">
                        <p className="text-[10px] text-[#b8860b] uppercase tracking-[4px] mb-2 font-light">Məkan</p>
                        <p className="text-lg md:text-xl font-semibold text-gray-900">Boradigah şadlıq sarayı</p>
                      </div>
                    </div>
                  </div>

                  {/* Close Guide */}
                  <div className="pb-6 text-[8px] tracking-[4px] text-gray-400 uppercase font-light animate-pulse">
                    Bağlamaq üçün toxun
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        )}
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
        
        body {
          font-family: 'Cormorant Garamond', serif;
          background: black;
          overflow: hidden;
        }

        .font-playfair {
          font-family: 'Playfair Display', serif;
        }
      `}} />
    </div>
  );
}
