// Web Speech API pronunciation + cheerful Web Audio feedback tones

let soundEnabled = true;

export function setSoundEnabled(enabled: boolean) {
  soundEnabled = enabled;
  if (!enabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

function getEnglishVoice(preferAlt = false): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (enVoices.length === 0) return null;

  const preferred = enVoices.filter(
    (v) =>
      v.lang.toLowerCase().includes('en-us') ||
      v.lang.toLowerCase().includes('en-gb')
  );
  const pool = preferred.length > 0 ? preferred : enVoices;
  if (preferAlt && pool.length > 1) {
    return pool[1];
  }
  return pool[0];
}

export function speakEnglish(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    preferAltVoice?: boolean;
    onStart?: () => void;
    onEnd?: () => void;
  }
) {
  if (!soundEnabled) {
    options?.onEnd?.();
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = options?.rate ?? 0.9;
    utterance.pitch = options?.pitch ?? 1.05;

    const voice = getEnglishVoice(options?.preferAltVoice);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => options?.onStart?.();
    utterance.onend = () => options?.onEnd?.();
    utterance.onerror = () => options?.onEnd?.();

    window.speechSynthesis.speak(utterance);
  } catch {
    options?.onEnd?.();
  }
}

export function speakDialogue(
  lineA: string,
  lineB: string,
  onSpeakingChange?: (speaker: 'A' | 'B' | null) => void
) {
  if (!soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onSpeakingChange?.(null);
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterA = new SpeechSynthesisUtterance(lineA);
    utterA.lang = 'en-US';
    utterA.rate = 0.9;
    utterA.pitch = 1.05;
    const voiceA = getEnglishVoice(false);
    if (voiceA) utterA.voice = voiceA;

    const cleanLineB = lineB.replace(/\s*\/\s*/g, '. Or: ');
    const utterB = new SpeechSynthesisUtterance(cleanLineB);
    utterB.lang = 'en-US';
    utterB.rate = 0.9;
    utterB.pitch = 1.18;
    const voiceB = getEnglishVoice(true);
    if (voiceB) utterB.voice = voiceB;

    utterA.onstart = () => onSpeakingChange?.('A');
    utterA.onend = () => {
      onSpeakingChange?.('B');
      window.speechSynthesis.speak(utterB);
    };
    utterA.onerror = () => onSpeakingChange?.(null);

    utterB.onend = () => onSpeakingChange?.(null);
    utterB.onerror = () => onSpeakingChange?.(null);

    window.speechSynthesis.speak(utterA);
  } catch {
    onSpeakingChange?.(null);
  }
}

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playFeedbackTone(type: 'success' | 'tryAgain' | 'celebrate') {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes =
      type === 'celebrate'
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === 'success'
        ? [523.25, 659.25, 783.99]
        : [330, 277.18];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'tryAgain' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);

      gain.gain.setValueAtTime(0.001, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.24);
    });
  } catch {
    // Ignore audio errors cleanly
  }
}
