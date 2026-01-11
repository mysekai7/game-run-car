"use client";

interface HowToPlayModalProps {
    onClose: () => void;
}

export default function HowToPlayModal({ onClose }: HowToPlayModalProps) {
    return (
        <div className="modal-backdrop cyberpunk-overlay scanlines" onClick={onClose}>
            <div
                className="cyberpunk-panel p-6 min-w-[320px] max-w-[400px]"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="how-to-play-title"
                style={{ background: 'rgba(10, 10, 26, 0.95)' }}
            >
                <h2 id="how-to-play-title" className="text-2xl font-bold mb-6 neon-cyan font-mono tracking-wider">
                    // TUTORIAL //
                </h2>

                <div className="space-y-5 text-[var(--color-text-primary)]">
                    <div className="border-b border-[rgba(0,255,255,0.2)] pb-4">
                        <h3 className="font-mono text-sm mb-2 neon-pink tracking-wider">&gt; OBJECTIVE</h3>
                        <p className="text-sm text-[var(--color-text-secondary)] font-mono">
                            Navigate the neon streets. Avoid obstacles. Collect credits to boost your score.
                        </p>
                    </div>

                    <div className="border-b border-[rgba(0,255,255,0.2)] pb-4">
                        <h3 className="font-mono text-sm mb-3 neon-pink tracking-wider">&gt; CONTROLS</h3>
                        <div className="text-sm text-[var(--color-text-secondary)] space-y-2 font-mono">
                            <p className="neon-cyan text-xs tracking-wider mb-2">// DESKTOP //</p>
                            <p><span className="neon-yellow">[←]</span> <span className="neon-yellow">[→]</span> Change lanes</p>
                            <p><span className="neon-yellow">[SPACE]</span> Pause/Resume</p>
                            <p className="neon-pink text-xs tracking-wider mb-2 mt-4">// MOBILE //</p>
                            <p>Swipe <span className="neon-cyan">←</span>/<span className="neon-pink">→</span> to steer</p>
                            <p>Two-finger tap to pause</p>
                        </div>
                    </div>

                    <div className="pb-2">
                        <h3 className="font-mono text-sm mb-2 neon-pink tracking-wider">&gt; CREDITS</h3>
                        <p className="text-sm text-[var(--color-text-secondary)] font-mono">
                            Each token = <span className="neon-yellow">+10</span> credits
                        </p>
                    </div>
                </div>

                <button
                    onClick={onClose}
                    className="btn btn-cyberpunk w-full mt-6"
                    aria-label="Got it"
                >
                    [ UNDERSTOOD ]
                </button>
            </div>
        </div>
    );
}
