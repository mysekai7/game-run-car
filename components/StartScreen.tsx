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
        <div className="start-screen scanlines relative">
            {/* Animated background grid */}
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `
                    linear-gradient(var(--neon-cyan) 1px, transparent 1px),
                    linear-gradient(90deg, var(--neon-cyan) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
                animation: 'grid-move 20s linear infinite',
            }} />

            {/* Settings Button */}
            <button
                onClick={onSettings}
                className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center border-2 border-[var(--neon-cyan)] bg-[rgba(0,255,255,0.1)] hover:bg-[rgba(0,255,255,0.3)] transition-all hover:shadow-[0_0_20px_rgba(0,255,255,0.5)]"
                aria-label="Settings"
                style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--neon-cyan)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ filter: 'drop-shadow(0 0 4px var(--neon-cyan))' }}
                >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
            </button>

            {/* Game Title */}
            <h1 className="cyberpunk-title mb-2">NEON RACER</h1>
            <p className="text-[var(--neon-pink)] font-mono text-sm tracking-[0.3em] mb-8" style={{ textShadow: '0 0 10px var(--neon-pink)' }}>
                // CYBERPUNK EDITION //
            </p>

            {/* High Score */}
            <div className="cyberpunk-panel mb-8 px-6">
                <span className="hud-label">HIGH SCORE</span>
                <span className="hud-value neon-yellow">{highScore}</span>
            </div>

            {/* Play Button */}
            <button onClick={onPlay} className="btn btn-cyberpunk mb-4 min-w-[200px]" aria-label="Play">
                [ JACK IN ]
            </button>

            {/* How to Play Button */}
            <button
                onClick={onHowToPlay}
                className="btn btn-cyberpunk-pink mb-8 min-w-[200px]"
                aria-label="How to Play"
            >
                [ TUTORIAL ]
            </button>

            {/* Controls Hint */}
            <div className="text-[var(--color-text-secondary)] font-mono text-xs tracking-wider">
                <p className="mb-1">
                    <span className="neon-cyan">←</span> <span className="neon-pink">→</span> OR SWIPE TO STEER
                </p>
                <p>
                    <span className="neon-cyan">[SPACE]</span> TO PAUSE
                </p>
            </div>

            {/* Version info */}
            <p className="absolute bottom-4 text-[var(--color-text-secondary)] font-mono text-xs opacity-50">
                v2.0.77 // NIGHT_CITY_BUILD
            </p>
        </div>
    );
}
