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
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="crash-title">
            <h2 id="crash-title" className="overlay-title text-[var(--color-danger)]">
                CRASHED
            </h2>

            <div className="text-center mb-6">
                <p className="overlay-subtitle">FINAL SCORE: {score}</p>
                <p className="text-[var(--color-text-secondary)]">DISTANCE: {distance}m</p>
                {score >= highScore && score > 0 && (
                    <p className="text-[var(--color-primary)] mt-2 font-semibold">🏆 NEW HIGH SCORE!</p>
                )}
            </div>

            {!showSubmit ? (
                <div className="flex flex-col gap-3">
                    <button
                        onClick={onRetry}
                        className="btn btn-primary"
                        aria-label="Retry"
                        autoFocus
                    >
                        RETRY
                    </button>
                    {!saved && (
                        <button
                            onClick={() => setShowSubmit(true)}
                            className="btn btn-accent"
                            aria-label="Submit Score"
                        >
                            SUBMIT SCORE
                        </button>
                    )}
                    {saved && (
                        <p className="text-[var(--color-primary)] text-center">Score saved!</p>
                    )}
                </div>
            ) : (
                <div className="modal-content mt-4">
                    <label className="block mb-2 text-[var(--color-text-primary)]">
                        NAME (max 32 chars)
                    </label>
                    <input
                        type="text"
                        value={playerName}
                        onChange={(e) => {
                            setPlayerName(e.target.value);
                            setError(null);
                        }}
                        maxLength={32}
                        className="w-full p-3 rounded-lg bg-[var(--color-surface)] text-[var(--color-text-primary)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        placeholder="Enter your name"
                        autoFocus
                    />
                    {error && <p className="error-message">{error}</p>}

                    <div className="flex gap-3 mt-4">
                        <button onClick={handleSubmit} className="btn btn-accent flex-1" aria-label="Save">
                            SAVE
                        </button>
                        <button
                            onClick={() => setShowSubmit(false)}
                            className="btn btn-secondary flex-1"
                            aria-label="Cancel"
                        >
                            CANCEL
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
