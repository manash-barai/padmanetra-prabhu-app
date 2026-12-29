import React from "react";
import YoutubePlayer from "react-native-youtube-iframe";
import type { YoutubeVideoPlayerProps } from "./YoutubeVideoPlayer.types";

export const YoutubeVideoPlayer: React.FC<YoutubeVideoPlayerProps> = ({
  videoId,
  width,
  height,
  play,
  onChangeState,
}) => (
  <YoutubePlayer
    width={width}
    height={height}
    videoId={videoId}
    play={play}
    mute={false}
    onChangeState={onChangeState}
  />
);
