"use client";

interface HowToPlayModalProps {
    onClose: () => void;
}

export default function HowToPlayModal({ onClose }: HowToPlayModalProps) {
    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="how-to-play-title"
            >
                <h2 id="how-to-play-title" className="modal-title">
                    HOW TO PLAY
                </h2>

                <div className="space-y-4 text-[var(--color-text-primary)]">
                    <div>
                        <h3 className="font-semibold mb-2 text-[var(--color-primary)]">🎯 Goal</h3>
                        <p className="text-sm text-[var(--color-text-secondary)]">
                            Drive as far as you can! Dodge obstacles and collect coins to increase your score.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2 text-[var(--color-primary)]">🎮 Controls</h3>
                        <div className="text-sm text-[var(--color-text-secondary)] space-y-1">
                            <p><strong>Desktop:</strong></p>
                            <p>← / → Arrow keys to change lanes</p>
                            <p>Space to pause/resume</p>
                            <p className="mt-2"><strong>Mobile:</strong></p>
                            <p>Swipe left/right to change lanes</p>
                            <p>Two-finger tap to pause/resume</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2 text-[var(--color-primary)]">💰 Scoring</h3>
                        <p className="text-sm text-[var(--color-text-secondary)]">
                            Each coin collected = +10 points
                        </p>
                    </div>
                </div>

                <button
                    onClick={onClose}
                    className="btn btn-primary w-full mt-6"
                    aria-label="Got it"
                >
                    GOT IT
                </button>
            </div>
        </div>
    );
}
