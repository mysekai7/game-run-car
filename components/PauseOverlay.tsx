"use client";

interface PauseOverlayProps {
    onResume: () => void;
}

export default function PauseOverlay({ onResume }: PauseOverlayProps) {
    return (
        <div className="overlay cyberpunk-overlay scanlines" role="dialog" aria-modal="true" aria-labelledby="pause-title">
            <h2 id="pause-title" className="cyberpunk-title mb-8">
                PAUSED
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-6 font-mono tracking-wider">
                // SYSTEM HALTED //
            </p>
            <button
                onClick={onResume}
                className="btn btn-cyberpunk mt-4"
                aria-label="Resume"
                autoFocus
            >
                [ RESUME ]
            </button>
        </div>
    );
}
