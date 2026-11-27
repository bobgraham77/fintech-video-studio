'use client';

import { useState } from 'react';

export default function YouTubeVideo({
  videoId,
  title,
  poster,
}: {
  videoId: string;
  title: string;
  poster?: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="yt-embed"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&color=white&hl=en`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="yt-facade"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster ?? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
        alt=""
        className="yt-facade-thumb"
      />
      <span className="video-play-button" aria-hidden>
        ▶
      </span>
    </button>
  );
}
