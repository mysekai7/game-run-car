"use client";

import { useState, useEffect } from "react";
import { getSettings, saveSettings, type GameSettings } from "@/lib/storage";

interface SettingsModalProps {
    onClose: () => void;
}

export default function SettingsModal({ onClose }: SettingsModalProps) {
    const [settings, setSettings] = useState<GameSettings>({
        musicOn: true,
        sfxOn: true,
    });
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setSettings(getSettings());
    }, []);

    const handleSave = () => {
        const success = saveSettings(settings);
        if (success) {
            onClose();
        } else {
            setError("Failed to save settings locally.");
        }
    };

    const toggleSetting = (key: keyof GameSettings) => {
        setSettings((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    return (
        <div className="modal-backdrop cyberpunk-overlay scanlines" onClick={onClose}>
            <div
                className="cyberpunk-panel p-6 min-w-[320px]"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-title"
                style={{ background: 'rgba(10, 10, 26, 0.95)' }}
            >
                <h2 id="settings-title" className="text-2xl font-bold mb-6 neon-cyan font-mono tracking-wider">
                    // SETTINGS //
                </h2>

                <div className="toggle-row border-b border-[rgba(0,255,255,0.2)] pb-4">
                    <span className="toggle-label font-mono text-[var(--color-text-secondary)]">MUSIC</span>
                    <button
                        className={`w-14 h-7 rounded-none relative transition-all ${
                            settings.musicOn
                                ? 'bg-[rgba(0,255,255,0.3)] border-2 border-[var(--neon-cyan)] shadow-[0_0_10px_rgba(0,255,255,0.5)]'
                                : 'bg-[rgba(255,255,255,0.1)] border-2 border-[var(--color-text-secondary)]'
                        }`}
                        onClick={() => toggleSetting("musicOn")}
                        aria-label={`Music ${settings.musicOn ? "on" : "off"}`}
                        aria-pressed={settings.musicOn}
                        style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}
                    >
                        <span className={`absolute top-1 w-5 h-5 transition-all ${
                            settings.musicOn
                                ? 'right-1 bg-[var(--neon-cyan)] shadow-[0_0_8px_var(--neon-cyan)]'
                                : 'left-1 bg-[var(--color-text-secondary)]'
                        }`} />
                    </button>
                </div>

                <div className="toggle-row border-b border-[rgba(0,255,255,0.2)] pb-4">
                    <span className="toggle-label font-mono text-[var(--color-text-secondary)]">SFX</span>
                    <button
                        className={`w-14 h-7 rounded-none relative transition-all ${
                            settings.sfxOn
                                ? 'bg-[rgba(0,255,255,0.3)] border-2 border-[var(--neon-cyan)] shadow-[0_0_10px_rgba(0,255,255,0.5)]'
                                : 'bg-[rgba(255,255,255,0.1)] border-2 border-[var(--color-text-secondary)]'
                        }`}
                        onClick={() => toggleSetting("sfxOn")}
                        aria-label={`SFX ${settings.sfxOn ? "on" : "off"}`}
                        aria-pressed={settings.sfxOn}
                        style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}
                    >
                        <span className={`absolute top-1 w-5 h-5 transition-all ${
                            settings.sfxOn
                                ? 'right-1 bg-[var(--neon-cyan)] shadow-[0_0_8px_var(--neon-cyan)]'
                                : 'left-1 bg-[var(--color-text-secondary)]'
                        }`} />
                    </button>
                </div>

                {error && <p className="text-[var(--neon-pink)] text-sm mt-2 font-mono">ERROR: {error}</p>}

                <div className="flex gap-3 mt-6">
                    <button onClick={handleSave} className="btn btn-cyberpunk flex-1" aria-label="Save">
                        [ SAVE ]
                    </button>
                    <button onClick={onClose} className="btn btn-cyberpunk-pink flex-1" aria-label="Cancel">
                        [ CANCEL ]
                    </button>
                </div>
            </div>
        </div>
    );
}
