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
        <div className="modal-backdrop" onClick={onClose}>
            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-title"
            >
                <h2 id="settings-title" className="modal-title">
                    SETTINGS
                </h2>

                <div className="toggle-row">
                    <span className="toggle-label">Music</span>
                    <button
                        className={`toggle-switch ${settings.musicOn ? "active" : ""}`}
                        onClick={() => toggleSetting("musicOn")}
                        aria-label={`Music ${settings.musicOn ? "on" : "off"}`}
                        aria-pressed={settings.musicOn}
                    />
                </div>

                <div className="toggle-row">
                    <span className="toggle-label">SFX</span>
                    <button
                        className={`toggle-switch ${settings.sfxOn ? "active" : ""}`}
                        onClick={() => toggleSetting("sfxOn")}
                        aria-label={`SFX ${settings.sfxOn ? "on" : "off"}`}
                        aria-pressed={settings.sfxOn}
                    />
                </div>

                {error && <p className="error-message">{error}</p>}

                <div className="flex gap-3 mt-6">
                    <button onClick={handleSave} className="btn btn-primary flex-1" aria-label="Save">
                        SAVE
                    </button>
                    <button onClick={onClose} className="btn btn-secondary flex-1" aria-label="Cancel">
                        CANCEL
                    </button>
                </div>
            </div>
        </div>
    );
}
