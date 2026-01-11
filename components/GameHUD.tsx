"use client";

interface GameHUDProps {
    score: number;
    distance: number;
}

export default function GameHUD({ score, distance }: GameHUDProps) {
    return (
        <div className="hud cyberpunk-hud">
            <div className="hud-item cyberpunk-panel">
                <span className="hud-label">CREDITS</span>
                <span className="hud-value neon-cyan">{score}</span>
            </div>
            <div className="hud-item cyberpunk-panel">
                <span className="hud-label">DISTANCE</span>
                <span className="hud-value neon-pink">{distance}m</span>
            </div>
        </div>
    );
}
