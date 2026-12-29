export interface YoutubeVideoPlayerProps {
  videoId: string;
  width: number;
  height: number;
  play: boolean;
  onChangeState: (state: string) => void;
}
