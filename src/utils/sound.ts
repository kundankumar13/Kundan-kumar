// Sound utility using HTML5 Audio for reliable click sounds across all browsers

const CLICK_SOUND_DATA_URI = 'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU'+Array(50).fill('A').join(''); // Simple pop or we can use a clean short beep data URI

// Let's use a reliable short synth beep via Web Audio API with guaranteed resume, plus an HTML5 Audio fallback
let audioCtx: AudioContext | null = null;

export const isSoundEnabled = (): boolean => {
  try {
    const val = localStorage.getItem('kundan_portfolio_sound_enabled');
    return val !== 'false';
  } catch (e) {
    return true;
  }
};

export const setSoundEnabled = (enabled: boolean) => {
  try {
    localStorage.setItem('kundan_portfolio_sound_enabled', String(enabled));
  } catch (e) {}
};

export const playClickSound = () => {
  try {
    if (!isSoundEnabled()) return;

    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume().then(() => {
        executeBeep(audioCtx!);
      }).catch(() => {});
    } else {
      executeBeep(audioCtx);
    }
  } catch (e) {
    // Fallback using HTML5 audio beep if Web Audio fails
    try {
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2ecgGJubm9ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5u');
      audio.volume = 0.2;
      audio.play().catch(() => {});
    } catch (err) {}
  }
};

function executeBeep(ctx: AudioContext) {
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {}
}

