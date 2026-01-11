"use client";

import { useEffect, useState } from "react";
import { getHighScore } from "@/lib/storage";

interface StartScreenProps {
    onPlay: () => void;
    onSettings: () => void;
    onHowToPlay: () => void;
}

export default function StartScreen({
    onPlay,
    onSettings,
    onHowToPlay,
}: StartScreenProps) {
    const [highScore, setHighScore] = useState(0);

    useEffect(() => {
        setHighScore(getHighScore());
    }, []);

    return (
        <div className="start-screen">
            {/* Settings Button */}
            <button
                onClick={onSettings}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-surface-light)] hover:bg-opacity-20 transition-colors"
                aria-label="Settings"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
            </button>

            {/* Game Title */}
            <h1 className="game-title">PLAY RUN CAR</h1>

            {/* High Score */}
            <p className="high-score">LOCAL HIGH SCORE: {highScore}</p>

            {/* Play Button */}
            <button onClick={onPlay} className="btn btn-primary" aria-label="Play">
                PLAY
            </button>

            {/* How to Play Button */}
            <button
                onClick={onHowToPlay}
                className="btn btn-secondary"
                aria-label="How to Play"
            >
                HOW TO PLAY
            </button>

            {/* Controls Hint */}
            <p className="controls-hint">
                Use ← → or swipe to steer.
                <br />
                Space to pause.
            </p>
        </div>
    );
}
