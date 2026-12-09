const muteKey = "portfolio-interface-sound-muted";
const muteChange = "portfolio-interface-sound-change";
let mutedForSession: boolean | undefined;

type Cue = {
  from: number;
  to: number;
  duration: number;
  attack: number;
  gain: number;
};

const cues = {
  stepForward: {
    from: 490,
    to: 710,
    duration: 0.06,
    attack: 0.005,
    gain: 0.039,
  },
  stepBack: { from: 680, to: 465, duration: 0.058, attack: 0.005, gain: 0.037 },
  expand: { from: 410, to: 600, duration: 0.095, attack: 0.014, gain: 0.032 },
  collapse: { from: 560, to: 350, duration: 0.082, attack: 0.009, gain: 0.029 },
  zoomIn: { from: 275, to: 500, duration: 0.147, attack: 0.028, gain: 0.034 },
  zoomOut: { from: 460, to: 240, duration: 0.122, attack: 0.017, gain: 0.03 },
} satisfies Record<string, Cue>;

let context: AudioContext | undefined;
let lastCue = -Infinity;

export function isInterfaceSoundMuted() {
  if (mutedForSession !== undefined) return mutedForSession;
  try {
    return localStorage.getItem(muteKey) === "1";
  } catch {
    return false;
  }
}

export function setInterfaceSoundMuted(muted: boolean) {
  try {
    localStorage.setItem(muteKey, muted ? "1" : "0");
    mutedForSession = undefined;
  } catch {
    mutedForSession = muted;
  }
  window.dispatchEvent(new Event(muteChange));
}

export function subscribeToInterfaceSound(onChange: () => void) {
  window.addEventListener(muteChange, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(muteChange, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export async function prepareInterfaceSound() {
  if (!window.AudioContext || isInterfaceSoundMuted()) return;
  // Open the shared context in the gesture when the motion may start later.
  if (!context && navigator.userActivation?.hasBeenActive === false) return;
  try {
    context ??= new AudioContext();
    if (context.state !== "running") await context.resume();
    return context;
  } catch {
    // Some browsers block playback until a user gesture is available.
  }
}

function playCue(audio: AudioContext, cue: Cue) {
  const start = audio.currentTime;
  const end = start + cue.duration;
  const envelope = audio.createGain();
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(cue.gain, start + cue.attack);
  envelope.gain.exponentialRampToValueAtTime(0.0001, end);
  envelope.connect(audio.destination);

  const source = audio.createOscillator();
  source.frequency.setValueAtTime(cue.from, start);
  source.frequency.exponentialRampToValueAtTime(cue.to, end);
  source.connect(envelope);
  source.start(start);
  source.stop(end);
}

export function playInterfaceSound(name: keyof typeof cues) {
  const requestedAt = performance.now();
  void prepareInterfaceSound()
    .then((audio) => {
      const now = performance.now();
      if (
        audio?.state !== "running" ||
        now - requestedAt > 150 ||
        now - lastCue < 65 ||
        isInterfaceSoundMuted()
      )
        return;

      lastCue = now;
      playCue(audio, cues[name]);
    })
    .catch(() => {});
}
