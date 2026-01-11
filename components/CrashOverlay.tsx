"use client";

import { useState, useEffect } from "react";
import { getHighScore, saveHighScore } from "@/lib/storage";

interface CrashOverlayProps {
    score: number;
    distance: number;
    onRetry: () => void;
}

export default function CrashOverlay({
    score,
    distance,
    onRetry,
}: CrashOverlayProps) {
    const [showSubmit, setShowSubmit] = useState(false);
    const [playerName, setPlayerName] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [saved, setSaved] = useState(false);
    const [highScore, setHighScore] = useState(0);

    useEffect(() => {
        const currentHigh = getHighScore();
        setHighScore(currentHigh);

        // Auto-save to local high score if higher
        if (score > currentHigh) {
            saveHighScore(score);
            setHighScore(score);
        }
    }, [score]);

    const handleSubmit = () => {
        if (!playerName.trim()) {
            setError("Name required, maximum 32 characters.");
            return;
        }
        if (playerName.length > 32) {
            setError("Name required, maximum 32 characters.");
            return;
        }

        // In V1, just save locally
        setSaved(true);
        setShowSubmit(false);
    };

    return (
        <div className="overlay cyberpunk-overlay scanlines" role="dialog" aria-modal="true" aria-labelledby="crash-title">
            <h2 id="crash-title" className="cyberpunk-title text-[var(--neon-pink)] mb-4" style={{ textShadow: '0 0 20px var(--neon-pink), 0 0 40px var(--neon-pink)' }}>
                CRASHED
            </h2>

            <p className="text-[var(--color-text-secondary)] mb-6 font-mono tracking-wider text-sm">
                // SYSTEM FAILURE //
            </p>

            <div className="text-center mb-8">
                <div className="cyberpunk-panel inline-block mb-4 px-8">
                    <span className="hud-label">FINAL SCORE</span>
                    <span className="hud-value neon-yellow text-3xl">{score}</span>
                </div>
                <p className="text-[var(--color-text-secondary)] font-mono">
                    DISTANCE: <span className="neon-cyan">{distance}m</span>
                </p>
                {score >= highScore && score > 0 && (
                    <p className="neon-yellow mt-4 font-bold tracking-wider animate-pulse">
                        ★ NEW HIGH SCORE ★
                    </p>
                )}
            </div>

            {!showSubmit ? (
                <div className="flex flex-col gap-4">
                    <button
                        onClick={onRetry}
                        className="btn btn-cyberpunk"
                        aria-label="Retry"
                        autoFocus
                    >
                        [ RETRY ]
                    </button>
                    {!saved && (
                        <button
                            onClick={() => setShowSubmit(true)}
                            className="btn btn-cyberpunk-pink"
                            aria-label="Submit Score"
                        >
                            [ SUBMIT SCORE ]
                        </button>
                    )}
                    {saved && (
                        <p className="neon-cyan text-center font-mono">// SCORE SAVED //</p>
                    )}
                </div>
            ) : (
                <div className="cyberpunk-panel p-6 mt-4" style={{ background: 'rgba(10, 10, 26, 0.9)' }}>
                    <label className="block mb-2 text-[var(--color-text-secondary)] font-mono text-sm tracking-wider">
                        ENTER_NAME (MAX 32 CHARS)
                    </label>
                    <input
                        type="text"
                        value={playerName}
                        onChange={(e) => {
                            setPlayerName(e.target.value);
                            setError(null);
                        }}
                        maxLength={32}
                        className="w-full p-3 bg-[rgba(0,255,255,0.1)] text-[var(--neon-cyan)] border border-[var(--neon-cyan)] rounded-none font-mono outline-none focus:bg-[rgba(0,255,255,0.2)] focus:shadow-[0_0_20px_rgba(0,255,255,0.3)]"
                        placeholder="> _"
                        autoFocus
                    />
                    {error && <p className="text-[var(--neon-pink)] text-sm mt-2 font-mono">ERROR: {error}</p>}

                    <div className="flex gap-3 mt-6">
                        <button onClick={handleSubmit} className="btn btn-cyberpunk-pink flex-1" aria-label="Save">
                            [ SAVE ]
                        </button>
                        <button
                            onClick={() => setShowSubmit(false)}
                            className="btn btn-cyberpunk flex-1"
                            aria-label="Cancel"
                        >
                            [ CANCEL ]
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
