"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
export default function MusicDock() {
  const audio = useRef<HTMLAudioElement>(null),
    wanted = useRef(true);
  const [playing, setPlaying] = useState(false),
    [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.18;
    try {
      wanted.current = localStorage.getItem("ib-sound") !== "off";
    } catch {}
    let disposed = false;
    const start = () => {
      if (!wanted.current) return;
      el.play()
        .then(() => {
          if (!disposed) remove();
        })
        .catch(() => {});
    };
    const gesture = (event: Event) => {
      if ((event.target as HTMLElement)?.closest?.(".ib-music")) return;
      if (el.paused) start();
    };
    const remove = () => {
      window.removeEventListener("pointerdown", gesture);
      window.removeEventListener("keydown", gesture);
    };
    if (wanted.current) {
      start();
      window.addEventListener("pointerdown", gesture, { passive: true });
      window.addEventListener("keydown", gesture);
    }
    return () => {
      disposed = true;
      remove();
    };
  }, []);
  function toggle() {
    const el = audio.current;
    if (!el) return;
    wanted.current = el.paused;
    try {
      localStorage.setItem("ib-sound", wanted.current ? "on" : "off");
    } catch {}
    if (wanted.current) el.play().catch(() => {});
    else el.pause();
  }
  return (
    <div className="ib-music">
      <audio
        ref={audio}
        src="/audio/moto.mp3"
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        onClick={toggle}
        disabled={failed}
        aria-label={playing ? "Couper la musique" : "Activer la musique"}
        aria-pressed={playing}
      >
        {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
        <span>
          {failed
            ? "Son indisponible"
            : playing
              ? "Son activé"
              : "Activer le son"}
        </span>
        <span
          className={`ib-equalizer ${playing ? "is-playing" : ""}`}
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}
