"use client";

interface PauseOverlayProps {
    onResume: () => void;
}

export default function PauseOverlay({ onResume }: PauseOverlayProps) {
    return (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="pause-title">
            <h2 id="pause-title" className="overlay-title">
                PAUSED
            </h2>
            <button
                onClick={onResume}
                className="btn btn-primary mt-4"
                aria-label="Resume"
                autoFocus
            >
                RESUME
            </button>
        </div>
    );
}
