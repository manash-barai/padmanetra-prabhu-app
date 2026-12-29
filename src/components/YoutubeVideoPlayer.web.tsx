import React from "react";
import type { YoutubeVideoPlayerProps } from "./YoutubeVideoPlayer.types";

export const YoutubeVideoPlayer: React.FC<YoutubeVideoPlayerProps> = ({
  videoId,
  play,
}) => (
  <iframe
    title="YouTube video player"
    src={`https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=${play ? 1 : 0}&mute=1&playsinline=1&rel=0`}
    width="100%"
    height="100%"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    style={{
      width: "100%",
      height: "100%",
      display: "block",
      border: 0,
    }}
  />
);
