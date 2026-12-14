"use client";

import { useEffect, useRef } from "react";

interface MusicPlayerProps {
  videoId: string;
  startSeconds: number;
  playing: boolean;
  paused: boolean;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        options: {
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

export default function MusicPlayer({
  videoId,
  startSeconds,
  playing,
  paused,
}: MusicPlayerProps) {
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);

  useEffect(() => {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);

    window.onYouTubeIframeAPIReady = () => {
      readyRef.current = true;
      if (playing) createPlayer();
    };

    return () => {
      playerRef.current?.destroy();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (playing && readyRef.current && !playerRef.current) {
      createPlayer();
    }
  }, [playing]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!playerRef.current) return;
    if (paused) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  }, [paused]);

  function createPlayer() {
    playerRef.current = new window.YT.Player("yt-player", {
      videoId,
      playerVars: {
        autoplay: 1,
        start: startSeconds,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
      },
      events: {
        onReady: (e) => e.target.playVideo(),
      },
    });
  }

  return (
    <div
      style={{ position: "fixed", width: 1, height: 1, overflow: "hidden", opacity: 0, pointerEvents: "none" }}
      aria-hidden="true"
    >
      <div id="yt-player" />
    </div>
  );
}
