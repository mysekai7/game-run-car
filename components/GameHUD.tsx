"use client";

interface GameHUDProps {
    score: number;
    distance: number;
}

export default function GameHUD({ score, distance }: GameHUDProps) {
    return (
        <div className="hud">
            <div className="hud-item">
                SCORE: {score}
            </div>
            <div className="hud-item">
                DISTANCE: {distance}m
            </div>
        </div>
    );
}
