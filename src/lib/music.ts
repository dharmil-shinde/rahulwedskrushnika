/**
 * Window event a video player fires when it starts and the site cannot observe the playback itself
 * (YouTube embeds). BackgroundMusic pauses for it. Self-hosted <video> needs nothing: its own
 * play/pause events are picked up directly.
 */
export const VIDEO_PLAY_EVENT = "rk:video-play";
