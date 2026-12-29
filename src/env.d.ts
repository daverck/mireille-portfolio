/// <reference types="astro/client" />

interface SoundCloudWidget {
  bind(event: string, listener: (e?: { relativePosition?: number; currentPosition?: number }) => void): void;
  getDuration(callback: (durationMs: number) => void): void;
  seekTo(milliseconds: number): void;
  play(): void;
  pause(): void;
}

interface SoundCloudWidgetFactory {
  (iframe: HTMLIFrameElement): SoundCloudWidget;
  Events: {
    PLAY_PROGRESS: string;
    PAUSE: string;
    FINISH: string;
  };
}

interface Window {
  SC?: {
    Widget?: SoundCloudWidgetFactory;
  };
}
