import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const AudioPlayer = () => {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    // Load mute state from localStorage
    const savedMuteState = localStorage.getItem('isAudioMuted');
    if (savedMuteState !== null) {
      setIsMuted(savedMuteState === 'true');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('isAudioMuted', isMuted);
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
      if (!isMuted) {
        audioRef.current.play().catch(() => {
          console.log("Autoplay blocked by browser. User interaction required.");
          setIsMuted(true);
        });
      }
    }
  }, [isMuted]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex items-center gap-3">
      <div className={`flex items-center gap-1 h-8 px-2 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 rounded-full transition-all duration-500 overflow-hidden ${isMuted ? 'w-0 opacity-0' : 'w-24 opacity-100'}`}>
        <div className="flex gap-0.5 items-end h-3">
          {[40, 70, 50, 90, 60].map((height, i) => (
            <div 
              key={i} 
              className="w-1 bg-red-600 animate-audio-bar" 
              style={{ 
                height: `${height}%`,
                animationDelay: `${i * 0.1}s` 
              }}
            />
          ))}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 whitespace-nowrap">NotEnoughTime</span>
      </div>
      
      <button 
        onClick={toggleMute}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border ${
          isMuted 
            ? 'bg-neutral-900 border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-600' 
            : 'bg-red-600 border-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:scale-110'
        }`}
        title={isMuted ? "Unmute atmosphere" : "Mute atmosphere"}
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      <audio 
        ref={audioRef}
        src="/NotEnoughTime.mp3" 
        loop 
        preload="auto"
      />
    </div>
  );
};

export default AudioPlayer;
