"use client";

import { useEffect, useRef } from "react";

export default function ScrollSound() {
  const lastPlayedRef = useRef<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isUnlockedRef = useRef<boolean>(false);

  useEffect(() => {
    // Instantiate audio object on the client side
    const audio = new Audio("/sounds/page-turn.mp3");
    audio.volume = 0.5; // Subtly blended volume
    audioRef.current = audio;

    const playAudio = () => {
      const now = Date.now();
      // Throttling to 4 seconds to prevent sound overlapping during continuous scrolling
      if (now - lastPlayedRef.current > 4000) {
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play()
            .then(() => {
              isUnlockedRef.current = true;
            })
            .catch((err) => {
              console.log("Audio playback deferred:", err);
            });
          lastPlayedRef.current = now;
        }
      }
    };

    // Unlock logic for iOS Safari and other strict mobile browsers
    const unlock = () => {
      if (audioRef.current && !isUnlockedRef.current) {
        audioRef.current.play()
          .then(() => {
            audioRef.current!.pause();
            audioRef.current!.currentTime = 0;
            isUnlockedRef.current = true;
            console.log("Audio element successfully unlocked");
            cleanupUnlockListeners();
          })
          .catch((err) => {
            console.log("Silent unlock failed, will retry on next user gesture:", err);
          });
      }
    };

    const cleanupUnlockListeners = () => {
      window.removeEventListener("click", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("touchend", unlock);
      window.removeEventListener("mousedown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    // Add unlock listeners
    window.addEventListener("click", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("touchend", unlock, { passive: true });
    window.addEventListener("mousedown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    // Listen to direct user interactions that lead to scrolling
    window.addEventListener("scroll", playAudio, { passive: true });
    window.addEventListener("wheel", playAudio, { passive: true });
    window.addEventListener("touchmove", playAudio, { passive: true });
    window.addEventListener("touchstart", playAudio, { passive: true });
    window.addEventListener("mousedown", playAudio, { passive: true });
    window.addEventListener("keydown", playAudio, { passive: true });

    return () => {
      cleanupUnlockListeners();
      window.removeEventListener("scroll", playAudio);
      window.removeEventListener("wheel", playAudio);
      window.removeEventListener("touchmove", playAudio);
      window.removeEventListener("touchstart", playAudio);
      window.removeEventListener("mousedown", playAudio);
      window.removeEventListener("keydown", playAudio);
    };
  }, []);

  return null;
}

