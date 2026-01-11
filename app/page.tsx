"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import StartScreen from "@/components/StartScreen";
import SettingsModal from "@/components/SettingsModal";
import HowToPlayModal from "@/components/HowToPlayModal";

// Dynamic import for ThreeJS game to avoid SSR issues
const GameCanvas = dynamic(() => import("@/components/GameCanvas"), {
    ssr: false,
    loading: () => (
        <div className="canvas-container flex items-center justify-center">
            <div className="text-[var(--color-text-secondary)]">Loading game...</div>
        </div>
    ),
});

export type GameState = "start" | "playing" | "paused" | "crashed";

export default function Home() {
    const [gameState, setGameState] = useState<GameState>("start");
    const [showSettings, setShowSettings] = useState(false);
    const [showHowToPlay, setShowHowToPlay] = useState(false);
    const [score, setScore] = useState(0);
    const [distance, setDistance] = useState(0);

    const handlePlay = () => {
        setScore(0);
        setDistance(0);
        setGameState("playing");
    };

    const handleRetry = () => {
        setScore(0);
        setDistance(0);
        setGameState("playing");
    };

    const handlePause = () => {
        setGameState("paused");
    };

    const handleResume = () => {
        setGameState("playing");
    };

    const handleCrash = (finalScore: number, finalDistance: number) => {
        setScore(finalScore);
        setDistance(finalDistance);
        setGameState("crashed");
    };

    return (
        <main className="game-container">
            {gameState === "start" ? (
                <StartScreen
                    onPlay={handlePlay}
                    onSettings={() => setShowSettings(true)}
                    onHowToPlay={() => setShowHowToPlay(true)}
                />
            ) : (
                <GameCanvas
                    gameState={gameState}
                    onPause={handlePause}
                    onResume={handleResume}
                    onCrash={handleCrash}
                    onRetry={handleRetry}
                    score={score}
                    distance={distance}
                    setScore={setScore}
                    setDistance={setDistance}
                />
            )}

            {showSettings && (
                <SettingsModal onClose={() => setShowSettings(false)} />
            )}

            {showHowToPlay && (
                <HowToPlayModal onClose={() => setShowHowToPlay(false)} />
            )}
        </main>
    );
}
