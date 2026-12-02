/**
 * Synthesises a soft temple-bell strike with the Web Audio API, so no audio
 * file is needed. Must be called from a user gesture (e.g. a click).
 */
export function playTempleBell(volume = 0.22) {
  try {
    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = volume;
    master.connect(ctx.destination);

    const strike = (at: number, base: number, level: number) => {
      // Bell-like inharmonic partials: [ratio, relative level, decay seconds]
      const partials: [number, number, number][] = [
        [0.5, 0.35, 4.5],
        [1, 1, 3.6],
        [2.01, 0.55, 2.4],
        [2.76, 0.4, 1.8],
        [4.07, 0.22, 1.2],
        [5.43, 0.14, 0.8],
      ];
      for (const [ratio, partialLevel, decay] of partials) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = base * ratio;
        const t = ctx.currentTime + at;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(partialLevel * level, t + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);
        osc.connect(gain).connect(master);
        osc.start(t);
        osc.stop(t + decay + 0.05);
      }
    };

    strike(0, 660, 0.5);
    strike(0.9, 622, 0.32);

    window.setTimeout(() => void ctx.close(), 6000);
  } catch {
    // Audio is a nice-to-have; ignore failures (autoplay policy, old browsers).
  }
}
