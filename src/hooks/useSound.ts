let audioContext: AudioContext | null = null;

function getAudioContext() {
  if (!audioContext)
    audioContext = new (
      window.AudioContext || (window as any).webkitAudioContext
    )();
  return audioContext;
}

export function playTone(
  frequency = 440,
  duration = 0.12,
  type: OscillatorType = "sine",
  volume = 0.08,
) {
  const ctx = getAudioContext();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = frequency;
  g.gain.value = volume;
  o.connect(g);
  g.connect(ctx.destination);
  const now = ctx.currentTime;
  o.start(now);
  o.stop(now + duration);
  g.gain.setTargetAtTime(0, now + duration * 0.7, 0.02);
}

export function playClick() {
  playTone(880, 0.06, "square", 0.06);
}
export function playLock() {
  playTone(220, 0.26, "sawtooth", 0.12);
  playTone(440, 0.14, "sine", 0.06);
}
export function playAlarm() {
  playTone(120, 0.18, "sawtooth", 0.14);
  setTimeout(() => playTone(180, 0.12, "sawtooth", 0.12), 120);
}

export default function useSound() {
  return { playClick, playLock, playAlarm };
}
