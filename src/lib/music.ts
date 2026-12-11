/**
 * Window event a video player fires when it starts and the site cannot observe the playback itself
 * (YouTube embeds). BackgroundMusic pauses for it. Self-hosted <video> needs nothing: its own
 * play/pause events are picked up directly.
 */
export const VIDEO_PLAY_EVENT = "rk:video-play";

/**
 * Window event the Sacred Touch intro's Enter button fires on click. BackgroundMusic starts the
 * song for it straight away, inside the visitor's tap, which browsers accept as permission to play.
 */
export const INTRO_ENTER_EVENT = "rk:intro-enter";
