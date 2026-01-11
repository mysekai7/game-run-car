import { STORAGE_KEYS, DEFAULT_SETTINGS } from "./constants";

export interface GameSettings {
    musicOn: boolean;
    sfxOn: boolean;
}

// Get settings from localStorage
export function getSettings(): GameSettings {
    if (typeof window === "undefined") {
        return DEFAULT_SETTINGS;
    }

    try {
        const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        if (stored) {
            return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
        }
    } catch (error) {
        console.warn("Failed to read settings from localStorage:", error);
    }

    return DEFAULT_SETTINGS;
}

// Save settings to localStorage
export function saveSettings(settings: GameSettings): boolean {
    if (typeof window === "undefined") {
        return false;
    }

    try {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
        return true;
    } catch (error) {
        console.error("Failed to save settings to localStorage:", error);
        return false;
    }
}

// Get high score from localStorage
export function getHighScore(): number {
    if (typeof window === "undefined") {
        return 0;
    }

    try {
        const stored = localStorage.getItem(STORAGE_KEYS.HIGH_SCORE);
        if (stored) {
            return parseInt(stored, 10) || 0;
        }
    } catch (error) {
        console.warn("Failed to read high score from localStorage:", error);
    }

    return 0;
}

// Save high score to localStorage (only if higher than current)
export function saveHighScore(score: number): boolean {
    if (typeof window === "undefined") {
        return false;
    }

    try {
        const currentHigh = getHighScore();
        if (score > currentHigh) {
            localStorage.setItem(STORAGE_KEYS.HIGH_SCORE, score.toString());
            return true;
        }
    } catch (error) {
        console.error("Failed to save high score to localStorage:", error);
    }

    return false;
}
