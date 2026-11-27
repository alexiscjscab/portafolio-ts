"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/icons";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.2);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.volume = volume;
      audio.muted = isMuted;

      try {
        await audio.play();
        setError("");
      } catch {
        setError("No se pudo reproducir la pista. Inténtalo nuevamente.");
      }
    } else {
      audio.pause();
    }
  };

  const handleSeek = (value: string) => {
    const nextTime = Number(value);
    if (!audioRef.current || !Number.isFinite(nextTime)) return;

    audioRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleVolumeChange = (value: string) => {
    const nextVolume = Number(value);
    if (!Number.isFinite(nextVolume)) return;

    setVolume(nextVolume);
    if (audioRef.current) audioRef.current.volume = nextVolume;

    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
      if (audioRef.current) audioRef.current.muted = false;
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) audioRef.current.muted = nextMuted;
  };

  return (
    <aside className={`music-player${isExpanded ? " music-player-expanded" : ""}`}>
      <audio
        ref={audioRef}
        src="/nami-lofi.mp3"
        preload="none"
        loop
        aria-label="Nami lo-fi"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onError={() => {
          setIsPlaying(false);
          setError("No se pudo cargar la pista de audio.");
        }}
      />

      <div className="music-player-main">
        <button
          className="music-player-play"
          type="button"
          aria-label={isPlaying ? "Pausar Nami lo-fi" : "Reproducir Nami lo-fi"}
          aria-pressed={isPlaying}
          onClick={togglePlayback}
        >
          <Icon name={isPlaying ? "pause" : "play"} />
        </button>
        <div className="music-player-track">
          <span className="music-player-label">LO-FI · PORTFOLIO</span>
          <strong>Nami lo-fi</strong>
        </div>
        {isExpanded ? (
          <button
            className="music-player-control"
            type="button"
            aria-label={isMuted ? "Activar volumen" : "Silenciar"}
            aria-pressed={isMuted}
            onClick={toggleMute}
          >
            <Icon name={isMuted ? "volume-off" : "volume"} />
          </button>
        ) : null}
        <button
          className="music-player-control music-player-expand"
          type="button"
          aria-label={isExpanded ? "Contraer reproductor" : "Expandir reproductor"}
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          <Icon name={isExpanded ? "chevron-down" : "chevron-up"} />
        </button>
      </div>

      {isExpanded ? (
        <div className="music-player-controls">
          <span className="music-player-time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <input
            className="music-player-progress"
            type="range"
            min="0"
            max={duration || 1}
            step="1"
            value={Math.min(currentTime, duration || 0)}
            aria-label="Posición de la pista"
            disabled={!duration}
            onChange={(event) => handleSeek(event.currentTarget.value)}
          />
          <input
            className="music-player-volume"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            aria-label="Volumen de la pista"
            onChange={(event) => handleVolumeChange(event.currentTarget.value)}
          />
        </div>
      ) : null}

      {error ? (
        <p className="music-player-error" role="status">
          {error}
        </p>
      ) : null}
    </aside>
  );
}
