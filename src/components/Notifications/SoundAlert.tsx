
import { useEffect, useRef, useState } from 'react';

type SoundAlertProps = {
  play: boolean;
  soundSrc: string;
  onFinish?: () => void;
};

export function SoundAlert({ play, soundSrc, onFinish }: SoundAlertProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(soundSrc);
      
      audioRef.current.addEventListener('ended', () => {
        setIsPlaying(false);
        if (onFinish) onFinish();
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, [soundSrc, onFinish]);

  useEffect(() => {
    if (play && !isPlaying && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => {
          console.error('Falha ao tocar o som de alerta:', err);
        });
    }
  }, [play, isPlaying]);

  return null; // This component doesn't render anything visible
}
