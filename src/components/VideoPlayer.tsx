"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { Loader2 } from "lucide-react";

export default function VideoPlayer({
  src,
  poster,
  title,
}: {
  src: string;
  poster?: string;
  title: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    const nativeHlsSupported = video.canPlayType(
      "application/vnd.apple.mpegurl"
    );

    if (!nativeHlsSupported && !Hls.isSupported()) {
      setError("Your browser doesn't support video playback for this title.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    // Native HLS support (Safari, iOS) — no library needed
    if (nativeHlsSupported) {
      video.src = src;
      const onLoaded = () => setLoading(false);
      const onError = () => setError("This video couldn't be loaded.");
      video.addEventListener("loadedmetadata", onLoaded);
      video.addEventListener("error", onError);
      return () => {
        video.removeEventListener("loadedmetadata", onLoaded);
        video.removeEventListener("error", onError);
      };
    }

    // Adaptive bitrate via hls.js for everyone else (Chrome, Firefox, Edge, Android)
    const hls = new Hls({
      // Start at a conservative quality, let ABR ramp up quickly
      startLevel: -1,
      autoStartLoad: true,
      maxBufferLength: 30,
    });
    hlsRef.current = hls;
    hls.loadSource(src);
    hls.attachMedia(video);

    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      setLoading(false);
    });

    hls.on(Hls.Events.ERROR, (_event, data) => {
      if (data.fatal) {
        switch (data.type) {
          case Hls.ErrorTypes.NETWORK_ERROR:
            setError("Connection issue — trying to recover.");
            hls.startLoad();
            break;
          case Hls.ErrorTypes.MEDIA_ERROR:
            setError("Playback issue — trying to recover.");
            hls.recoverMediaError();
            break;
          default:
            setError("This video couldn't be loaded.");
            hls.destroy();
            break;
        }
      }
    });

    return () => {
      hls.destroy();
      hlsRef.current = null;
    };
  }, [src]);

  return (
    <div className="relative w-full aspect-video bg-surface rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        controls
        playsInline
        poster={poster}
        className="h-full w-full"
        aria-label={title}
      />
      {loading && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-ink/70 pointer-events-none">
          <Loader2 className="animate-spin text-gold" size={36} />
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/90 text-center px-4">
          <p className="text-paper font-medium">{error}</p>
          <p className="text-paper-dim text-sm">
            Refresh the page, or try again in a moment.
          </p>
        </div>
      )}
    </div>
  );
}
