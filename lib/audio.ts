// Audio utility using Web Audio API for synthesized sounds
// No external audio files needed - generates sounds programmatically

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
    if (!audioContext) {
        audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return audioContext;
}

// Play coin collect sound - short high-pitched "ding"
export function playCoinSound(): void {
    try {
        const ctx = getAudioContext();

        // Create oscillator for the "ding" sound
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        // High pitched sound
        oscillator.frequency.setValueAtTime(880, ctx.currentTime); // A5
        oscillator.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1); // A6

        oscillator.type = "sine";

        // Quick fade out
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.2);
    } catch (e) {
        console.warn("Could not play coin sound:", e);
    }
}

// Play crash sound - low rumble with noise
export function playCrashSound(): void {
    try {
        const ctx = getAudioContext();

        // Create noise for crash effect
        const bufferSize = ctx.sampleRate * 0.5; // 0.5 seconds
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        // Generate noise
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1));
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        // Low pass filter for rumble effect
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(200, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.5);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        noise.start(ctx.currentTime);

        // Add a low impact thud
        const oscillator = ctx.createOscillator();
        const oscGain = ctx.createGain();

        oscillator.connect(oscGain);
        oscGain.connect(ctx.destination);

        oscillator.frequency.setValueAtTime(100, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.3);
        oscillator.type = "sine";

        oscGain.gain.setValueAtTime(0.4, ctx.currentTime);
        oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.3);
    } catch (e) {
        console.warn("Could not play crash sound:", e);
    }
}

// Play button click sound
export function playClickSound(): void {
    try {
        const ctx = getAudioContext();

        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.setValueAtTime(600, ctx.currentTime);
        oscillator.type = "square";

        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.05);
    } catch (e) {
        console.warn("Could not play click sound:", e);
    }
}

// Play countdown beep
export function playCountdownSound(final: boolean = false): void {
    try {
        const ctx = getAudioContext();

        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Higher pitch for final "GO" beep
        oscillator.frequency.setValueAtTime(final ? 880 : 440, ctx.currentTime);
        oscillator.type = "sine";

        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + (final ? 0.3 : 0.15));

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + (final ? 0.3 : 0.15));
    } catch (e) {
        console.warn("Could not play countdown sound:", e);
    }
}

// Play lane change swoosh
export function playLaneChangeSound(): void {
    try {
        const ctx = getAudioContext();

        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.setValueAtTime(300, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);
        oscillator.type = "sine";

        gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.1);
    } catch (e) {
        console.warn("Could not play lane change sound:", e);
    }
}

// Resume audio context (needed after user interaction on some browsers)
export function resumeAudioContext(): void {
    if (audioContext && audioContext.state === "suspended") {
        audioContext.resume();
    }
}
