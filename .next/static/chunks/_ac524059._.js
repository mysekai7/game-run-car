(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/audio.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Audio utility using Web Audio API for synthesized sounds
// No external audio files needed - generates sounds programmatically
__turbopack_context__.s([
    "playClickSound",
    ()=>playClickSound,
    "playCoinSound",
    ()=>playCoinSound,
    "playCountdownSound",
    ()=>playCountdownSound,
    "playCrashSound",
    ()=>playCrashSound,
    "playLaneChangeSound",
    ()=>playLaneChangeSound,
    "resumeAudioContext",
    ()=>resumeAudioContext
]);
let audioContext = null;
function getAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}
function playCoinSound() {
    try {
        const ctx = getAudioContext();
        // Create oscillator for the "ding" sound
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        // High pitched sound
        oscillator.frequency.setValueAtTime(880, ctx.currentTime); // A5
        oscillator.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1); // A6
        oscillator.type = "sine";
        // Quick fade out
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.2);
    } catch (e) {
        console.warn("Could not play coin sound:", e);
    }
}
function playCrashSound() {
    try {
        const ctx = getAudioContext();
        // Create noise for crash effect
        const bufferSize = ctx.sampleRate * 0.5; // 0.5 seconds
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        // Generate noise
        for(let i = 0; i < bufferSize; i++){
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1));
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        // Low pass filter for rumble effect
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(200, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.5);
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);
        noise.start(ctx.currentTime);
        // Add a low impact thud
        const oscillator = ctx.createOscillator();
        const oscGain = ctx.createGain();
        oscillator.connect(oscGain);
        oscGain.connect(ctx.destination);
        oscillator.frequency.setValueAtTime(100, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.3);
        oscillator.type = "sine";
        oscGain.gain.setValueAtTime(0.4, ctx.currentTime);
        oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.3);
    } catch (e) {
        console.warn("Could not play crash sound:", e);
    }
}
function playClickSound() {
    try {
        const ctx = getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        oscillator.frequency.setValueAtTime(600, ctx.currentTime);
        oscillator.type = "square";
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.05);
    } catch (e) {
        console.warn("Could not play click sound:", e);
    }
}
function playCountdownSound() {
    let final = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
    try {
        const ctx = getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        // Higher pitch for final "GO" beep
        oscillator.frequency.setValueAtTime(final ? 880 : 440, ctx.currentTime);
        oscillator.type = "sine";
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + (final ? 0.3 : 0.15));
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + (final ? 0.3 : 0.15));
    } catch (e) {
        console.warn("Could not play countdown sound:", e);
    }
}
function playLaneChangeSound() {
    try {
        const ctx = getAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        oscillator.frequency.setValueAtTime(300, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);
        oscillator.type = "sine";
        gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.1);
    } catch (e) {
        console.warn("Could not play lane change sound:", e);
    }
}
function resumeAudioContext() {
    if (audioContext && audioContext.state === "suspended") {
        audioContext.resume();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/GameHUD.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GameHUD
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
function GameHUD(param) {
    let { score, distance } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "hud cyberpunk-hud",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hud-item cyberpunk-panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hud-label",
                        children: "CREDITS"
                    }, void 0, false, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 12,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hud-value neon-cyan",
                        children: score
                    }, void 0, false, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 13,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 11,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hud-item cyberpunk-panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hud-label",
                        children: "DISTANCE"
                    }, void 0, false, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 16,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hud-value neon-pink",
                        children: [
                            distance,
                            "m"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 17,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 15,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 10,
        columnNumber: 9
    }, this);
}
_c = GameHUD;
var _c;
__turbopack_context__.k.register(_c, "GameHUD");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/PauseOverlay.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PauseOverlay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
function PauseOverlay(param) {
    let { onResume } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "overlay cyberpunk-overlay scanlines",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "pause-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "pause-title",
                className: "cyberpunk-title mb-8",
                children: "PAUSED"
            }, void 0, false, {
                fileName: "[project]/components/PauseOverlay.tsx",
                lineNumber: 10,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[var(--color-text-secondary)] mb-6 font-mono tracking-wider",
                children: "// SYSTEM HALTED //"
            }, void 0, false, {
                fileName: "[project]/components/PauseOverlay.tsx",
                lineNumber: 13,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onResume,
                className: "btn btn-cyberpunk mt-4",
                "aria-label": "Resume",
                autoFocus: true,
                children: "[ RESUME ]"
            }, void 0, false, {
                fileName: "[project]/components/PauseOverlay.tsx",
                lineNumber: 16,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PauseOverlay.tsx",
        lineNumber: 9,
        columnNumber: 9
    }, this);
}
_c = PauseOverlay;
var _c;
__turbopack_context__.k.register(_c, "PauseOverlay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/CrashOverlay.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CrashOverlay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function CrashOverlay(param) {
    let { score, distance, onRetry } = param;
    _s();
    const [showSubmit, setShowSubmit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [playerName, setPlayerName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [highScore, setHighScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CrashOverlay.useEffect": ()=>{
            const currentHigh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHighScore"])();
            setHighScore(currentHigh);
            // Auto-save to local high score if higher
            if (score > currentHigh) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveHighScore"])(score);
                setHighScore(score);
            }
        }
    }["CrashOverlay.useEffect"], [
        score
    ]);
    const handleSubmit = ()=>{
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "overlay cyberpunk-overlay scanlines",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "crash-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "crash-title",
                className: "cyberpunk-title text-[var(--neon-pink)] mb-4",
                style: {
                    textShadow: '0 0 20px var(--neon-pink), 0 0 40px var(--neon-pink)'
                },
                children: "CRASHED"
            }, void 0, false, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 51,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[var(--color-text-secondary)] mb-6 font-mono tracking-wider text-sm",
                children: "// SYSTEM FAILURE //"
            }, void 0, false, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 55,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cyberpunk-panel inline-block mb-4 px-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hud-label",
                                children: "FINAL SCORE"
                            }, void 0, false, {
                                fileName: "[project]/components/CrashOverlay.tsx",
                                lineNumber: 61,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hud-value neon-yellow text-3xl",
                                children: score
                            }, void 0, false, {
                                fileName: "[project]/components/CrashOverlay.tsx",
                                lineNumber: 62,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 60,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[var(--color-text-secondary)] font-mono",
                        children: [
                            "DISTANCE: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "neon-cyan",
                                children: [
                                    distance,
                                    "m"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/CrashOverlay.tsx",
                                lineNumber: 65,
                                columnNumber: 31
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 64,
                        columnNumber: 17
                    }, this),
                    score >= highScore && score > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "neon-yellow mt-4 font-bold tracking-wider animate-pulse",
                        children: "★ NEW HIGH SCORE ★"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 68,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 59,
                columnNumber: 13
            }, this),
            !showSubmit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onRetry,
                        className: "btn btn-cyberpunk",
                        "aria-label": "Retry",
                        autoFocus: true,
                        children: "[ RETRY ]"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 76,
                        columnNumber: 21
                    }, this),
                    !saved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowSubmit(true),
                        className: "btn btn-cyberpunk-pink",
                        "aria-label": "Submit Score",
                        children: "[ SUBMIT SCORE ]"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 85,
                        columnNumber: 25
                    }, this),
                    saved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "neon-cyan text-center font-mono",
                        children: "// SCORE SAVED //"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 94,
                        columnNumber: 25
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 75,
                columnNumber: 17
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cyberpunk-panel p-6 mt-4",
                style: {
                    background: 'rgba(10, 10, 26, 0.9)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block mb-2 text-[var(--color-text-secondary)] font-mono text-sm tracking-wider",
                        children: "ENTER_NAME (MAX 32 CHARS)"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 99,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        value: playerName,
                        onChange: (e)=>{
                            setPlayerName(e.target.value);
                            setError(null);
                        },
                        maxLength: 32,
                        className: "w-full p-3 bg-[rgba(0,255,255,0.1)] text-[var(--neon-cyan)] border border-[var(--neon-cyan)] rounded-none font-mono outline-none focus:bg-[rgba(0,255,255,0.2)] focus:shadow-[0_0_20px_rgba(0,255,255,0.3)]",
                        placeholder: "> _",
                        autoFocus: true
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 102,
                        columnNumber: 21
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[var(--neon-pink)] text-sm mt-2 font-mono",
                        children: [
                            "ERROR: ",
                            error
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 114,
                        columnNumber: 31
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3 mt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleSubmit,
                                className: "btn btn-cyberpunk-pink flex-1",
                                "aria-label": "Save",
                                children: "[ SAVE ]"
                            }, void 0, false, {
                                fileName: "[project]/components/CrashOverlay.tsx",
                                lineNumber: 117,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowSubmit(false),
                                className: "btn btn-cyberpunk flex-1",
                                "aria-label": "Cancel",
                                children: "[ CANCEL ]"
                            }, void 0, false, {
                                fileName: "[project]/components/CrashOverlay.tsx",
                                lineNumber: 120,
                                columnNumber: 25
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 116,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 98,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/CrashOverlay.tsx",
        lineNumber: 50,
        columnNumber: 9
    }, this);
}
_s(CrashOverlay, "1Y1pfhd2uWSRbPt789Y/iogetic=");
_c = CrashOverlay;
var _c;
__turbopack_context__.k.register(_c, "CrashOverlay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/GameCanvas.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GameCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/GameHUD.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PauseOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PauseOverlay.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CrashOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/CrashOverlay.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function GameCanvas(param) {
    let { gameState, onPause, onResume, onCrash, onRetry, score, distance, setScore, setDistance } = param;
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const sceneRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cameraRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rendererRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const carRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const roadRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dividersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const objectsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const animationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const lastSpawnRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        obstacle: 0,
        coin: 0
    });
    const lastDistanceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const roadOffsetRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Refs for scrolling environment objects
    const environmentDecorationsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const roadSceneElementsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const cloudsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const [currentLane, setCurrentLane] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1); // 0=left, 1=center, 2=right
    const [countdown, setCountdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(3);
    const [isShaking, setIsShaking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isCameraShaking, setIsCameraShaking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [internalScore, setInternalScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [internalDistance, setInternalDistance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const cameraShakeStartTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Initialize ThreeJS scene
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameCanvas.useEffect": ()=>{
            if (!containerRef.current) return;
            const container = containerRef.current;
            const width = container.clientWidth;
            const height = container.clientHeight;
            // Scene - Cyberpunk dark theme
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            scene.background = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].SKY_TOP);
            scene.fog = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FogExp2"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].SKY_TOP, 0.015); // Exponential fog for depth
            sceneRef.current = scene;
            // Camera
            const camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](60, width / height, 0.1, 150);
            camera.position.set(0, 8, -8);
            camera.lookAt(0, 0, 10);
            cameraRef.current = camera;
            // Renderer with cyberpunk post-processing ready
            const renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebGLRenderer"]({
                antialias: true
            });
            renderer.setSize(width, height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"];
            renderer.toneMappingExposure = 1.2;
            container.appendChild(renderer.domElement);
            rendererRef.current = renderer;
            // Cyberpunk lighting - dark with neon accents
            const ambientLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AmbientLight"](0x1a1a2e, 0.3);
            scene.add(ambientLight);
            // Purple/magenta accent light from above
            const topLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE, 0.5);
            topLight.position.set(0, 20, 10);
            scene.add(topLight);
            // Cyan accent light from below/front
            const frontLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN, 0.4);
            frontLight.position.set(0, 5, -10);
            scene.add(frontLight);
            // Hemisphere light for ambient neon glow
            const hemisphereLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HemisphereLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN, 0.3);
            scene.add(hemisphereLight);
            // Create cyberpunk sky environment
            createCyberpunkSky(scene);
            // Create cyberpunk city skyline
            createCyberpunkSkyline(scene);
            // Create road
            const road = createRoad();
            scene.add(road);
            roadRef.current = road;
            // Create car
            const car = createCar();
            car.position.set(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_POSITIONS[1], 0.3, 0);
            scene.add(car);
            carRef.current = car;
            // Add environment decorations
            addEnvironmentDecorations(scene);
            // Add road scene elements
            addRoadSceneElements(scene);
            // Handle resize
            const handleResize = {
                "GameCanvas.useEffect.handleResize": ()=>{
                    const newWidth = container.clientWidth;
                    const newHeight = container.clientHeight;
                    camera.aspect = newWidth / newHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(newWidth, newHeight);
                }
            }["GameCanvas.useEffect.handleResize"];
            window.addEventListener("resize", handleResize);
            return ({
                "GameCanvas.useEffect": ()=>{
                    window.removeEventListener("resize", handleResize);
                    if (animationRef.current) {
                        cancelAnimationFrame(animationRef.current);
                    }
                    renderer.dispose();
                    container.removeChild(renderer.domElement);
                }
            })["GameCanvas.useEffect"];
        }
    }["GameCanvas.useEffect"], []);
    // Helper function to dispose of Object3D (Mesh or Group)
    function disposeObject3D(obj) {
        if (obj instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"]) {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
                if (Array.isArray(obj.material)) {
                    obj.material.forEach((mat)=>mat.dispose());
                } else {
                    obj.material.dispose();
                }
            }
        }
        // Recursively dispose children
        obj.children.forEach((child)=>disposeObject3D(child));
    }
    // Create bright cyberpunk sky with vibrant gradient
    function createCyberpunkSky(scene) {
        // Create sky gradient backdrop
        const skyGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](300, 150);
        const skyCanvas = document.createElement('canvas');
        skyCanvas.width = 512;
        skyCanvas.height = 512;
        const skyCtx = skyCanvas.getContext('2d');
        if (skyCtx) {
            // Bright Cyberpunk gradient: purple to pink to orange sunset
            const gradient = skyCtx.createLinearGradient(0, 0, 0, 512);
            gradient.addColorStop(0, '#1a0a3e'); // Deep purple top
            gradient.addColorStop(0.2, '#3d1a6d'); // Rich purple
            gradient.addColorStop(0.4, '#6b2d8e'); // Bright purple
            gradient.addColorStop(0.55, '#ff1493'); // Deep pink
            gradient.addColorStop(0.7, '#ff6b9d'); // Light pink
            gradient.addColorStop(0.85, '#ff8c42'); // Orange
            gradient.addColorStop(0.95, '#ffdd00'); // Yellow horizon glow
            gradient.addColorStop(1, '#00ffff'); // Cyan reflection
            skyCtx.fillStyle = gradient;
            skyCtx.fillRect(0, 0, 512, 512);
            // Add bright stars with glow
            for(let i = 0; i < 150; i++){
                const x = Math.random() * 512;
                const y = Math.random() * 250;
                const size = Math.random() * 2 + 0.5;
                const colors = [
                    '#ffffff',
                    '#00ffff',
                    '#ff1493',
                    '#ffff00'
                ];
                skyCtx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
                skyCtx.beginPath();
                skyCtx.arc(x, y, size, 0, Math.PI * 2);
                skyCtx.fill();
            }
            // Add neon sun/moon
            const sunGradient = skyCtx.createRadialGradient(400, 380, 0, 400, 380, 60);
            sunGradient.addColorStop(0, '#ffff00');
            sunGradient.addColorStop(0.3, '#ff8c00');
            sunGradient.addColorStop(0.6, 'rgba(255, 100, 100, 0.5)');
            sunGradient.addColorStop(1, 'rgba(255, 100, 100, 0)');
            skyCtx.fillStyle = sunGradient;
            skyCtx.fillRect(340, 320, 120, 120);
        }
        const skyTexture = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](skyCanvas);
        const skyMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            map: skyTexture,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
        });
        const skyBackdrop = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](skyGeometry, skyMaterial);
        skyBackdrop.position.set(0, 30, 80);
        scene.add(skyBackdrop);
        // Add brighter neon "clouds" (floating geometric shapes)
        const neonClouds = [];
        for(let z = -10; z < __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH + 30; z += 12){
            const cloudConfigs = [
                {
                    x: -20 + Math.random() * 8,
                    y: 15 + Math.random() * 12,
                    scale: 0.6 + Math.random() * 0.6
                },
                {
                    x: 15 + Math.random() * 8,
                    y: 18 + Math.random() * 10,
                    scale: 0.5 + Math.random() * 0.7
                },
                {
                    x: -8 + Math.random() * 16,
                    y: 25 + Math.random() * 8,
                    scale: 0.4 + Math.random() * 0.4
                }
            ];
            cloudConfigs.forEach((config)=>{
                const neonCloud = createNeonCloud();
                neonCloud.position.set(config.x, config.y, z + Math.random() * 10);
                neonCloud.scale.setScalar(config.scale);
                scene.add(neonCloud);
                neonClouds.push(neonCloud);
            });
        }
        cloudsRef.current = neonClouds;
    }
    // Create bright neon geometric cloud (cyberpunk style)
    function createNeonCloud() {
        const cloud = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Use brighter geometric shapes with strong neon glow
        const colors = [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_ORANGE
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        // Main shape - varied geometric forms
        const shapeType = Math.random();
        let geometry;
        if (shapeType < 0.33) {
            // Elongated box
            geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](4, 0.4, 0.4);
        } else if (shapeType < 0.66) {
            // Diamond/octahedron
            geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OctahedronGeometry"](1, 0);
        } else {
            // Torus ring
            geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.8, 0.15, 8, 16);
        }
        const material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: color,
            transparent: true,
            opacity: 0.5
        });
        const shape = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](geometry, material);
        cloud.add(shape);
        // Add glowing edge lines
        const edgeGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EdgesGeometry"](geometry);
        const edgeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
            color: color,
            transparent: true,
            opacity: 1.0
        });
        const edges = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineSegments"](edgeGeometry, edgeMaterial);
        cloud.add(edges);
        return cloud;
    }
    // Create cyberpunk city skyline
    function createCyberpunkSkyline(scene) {
        const buildings = [];
        const sides = [
            -25,
            25
        ]; // Left and right sides
        for(let z = -10; z < __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH + 40; z += 4){
            sides.forEach((sideX, sideIndex)=>{
                const building = createCyberpunkBuilding();
                const offsetX = (Math.random() - 0.5) * 8;
                building.position.set(sideX + offsetX, 0, z + Math.random() * 3);
                scene.add(building);
                buildings.push(building);
            });
        }
    // Store buildings for scrolling (optional - they can be static for performance)
    // buildingsRef.current = buildings;
    }
    // Create a single cyberpunk building
    function createCyberpunkBuilding() {
        const building = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Random building dimensions
        const width = 2 + Math.random() * 4;
        const depth = 2 + Math.random() * 3;
        const height = 8 + Math.random() * 25;
        // Main building body
        const bodyGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](width, height, depth);
        const bodyMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].BUILDING_DARK,
            metalness: 0.8,
            roughness: 0.2
        });
        const body = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bodyGeometry, bodyMaterial);
        body.position.y = height / 2;
        building.add(body);
        // Add glowing windows
        const windowColors = [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW
        ];
        const windowRows = Math.floor(height / 2);
        const windowCols = Math.floor(width / 0.8);
        for(let row = 1; row < windowRows; row++){
            for(let col = 0; col < windowCols; col++){
                if (Math.random() > 0.4) {
                    const windowGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](0.3, 0.5);
                    const windowColor = windowColors[Math.floor(Math.random() * windowColors.length)];
                    const windowMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                        color: windowColor,
                        transparent: true,
                        opacity: 0.6 + Math.random() * 0.4
                    });
                    const windowMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](windowGeometry, windowMaterial);
                    windowMesh.position.set(-width / 2 + 0.5 + col * 0.8, row * 2, depth / 2 + 0.01);
                    building.add(windowMesh);
                }
            }
        }
        // Add neon accent lines on building edges
        const accentPositions = [
            {
                x: -width / 2,
                z: depth / 2
            },
            {
                x: width / 2,
                z: depth / 2
            }
        ];
        accentPositions.forEach((pos)=>{
            const lineGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.05, height, 0.05);
            const lineMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: Math.random() > 0.5 ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK,
                transparent: true,
                opacity: 0.8
            });
            const line = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](lineGeometry, lineMaterial);
            line.position.set(pos.x, height / 2, pos.z);
            building.add(line);
        });
        // Rooftop antenna or structure
        if (Math.random() > 0.5) {
            const antennaGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.05, 0.05, 3, 6);
            const antennaMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
            });
            const antenna = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](antennaGeometry, antennaMaterial);
            antenna.position.y = height + 1.5;
            building.add(antenna);
            // Blinking light on top
            const lightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.15, 8, 8);
            const lightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
            });
            const light = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](lightGeometry, lightMaterial);
            light.position.y = height + 3;
            building.add(light);
        }
        return building;
    }
    // Create bright neon road with lanes
    function createRoad() {
        const road = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        const dividers = [];
        // Ground (sides of the road) - dark purple
        const grassGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](60, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH + 20);
        const grassMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].GROUND,
            emissive: 0x1a0a2e,
            emissiveIntensity: 0.2
        });
        const grassMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](grassGeometry, grassMaterial);
        grassMesh.rotation.x = -Math.PI / 2;
        grassMesh.position.set(0, -0.01, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2);
        road.add(grassMesh);
        // Road surface - dark purple with subtle glow
        const roadGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH);
        const roadMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].ROAD,
            emissive: 0x1a1a3e,
            emissiveIntensity: 0.3,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
        });
        const roadMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](roadGeometry, roadMaterial);
        roadMesh.rotation.x = -Math.PI / 2;
        roadMesh.position.set(0, 0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(roadMesh);
        // Neon edge lines (bright pink/magenta) - thicker with glow
        const edgeLineGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](0.3, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH);
        const edgeLineMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
        });
        // Left edge line
        const leftEdge = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](edgeLineGeometry, edgeLineMaterial);
        leftEdge.rotation.x = -Math.PI / 2;
        leftEdge.position.set(-__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH / 2 + 0.15, 0.02, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(leftEdge);
        // Left edge glow
        const glowGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](0.8, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH);
        const glowMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK,
            transparent: true,
            opacity: 0.2
        });
        const leftGlow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](glowGeometry, glowMaterial);
        leftGlow.rotation.x = -Math.PI / 2;
        leftGlow.position.set(-__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH / 2 + 0.15, 0.01, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(leftGlow);
        // Right edge line
        const rightEdge = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](edgeLineGeometry, edgeLineMaterial);
        rightEdge.rotation.x = -Math.PI / 2;
        rightEdge.position.set(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH / 2 - 0.15, 0.02, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(rightEdge);
        // Right edge glow
        const rightGlow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](glowGeometry, glowMaterial);
        rightGlow.rotation.x = -Math.PI / 2;
        rightGlow.position.set(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH / 2 - 0.15, 0.01, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(rightGlow);
        // Lane dividers (bright cyan neon)
        const dividerGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](0.2, 3);
        const dividerMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN
        });
        // Create multiple divider segments that will be animated
        const dividerSpacing = 5;
        const numDividers = 15;
        for(let i = 0; i < numDividers; i++){
            const z = -5 + i * dividerSpacing;
            // Left divider
            const leftDivider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](dividerGeometry, dividerMaterial);
            leftDivider.rotation.x = -Math.PI / 2;
            leftDivider.position.set(-__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_WIDTH / 2.5, 0.02, z);
            road.add(leftDivider);
            dividers.push(leftDivider);
            // Right divider
            const rightDivider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](dividerGeometry, dividerMaterial);
            rightDivider.rotation.x = -Math.PI / 2;
            rightDivider.position.set(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_WIDTH / 2.5, 0.02, z);
            road.add(rightDivider);
            dividers.push(rightDivider);
        }
        // Add center line glow strips
        const centerGlowGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](0.5, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH);
        const centerGlowMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            transparent: true,
            opacity: 0.15
        });
        const leftCenterGlow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](centerGlowGeometry, centerGlowMaterial);
        leftCenterGlow.rotation.x = -Math.PI / 2;
        leftCenterGlow.position.set(-__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_WIDTH / 2.5, 0.01, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(leftCenterGlow);
        const rightCenterGlow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](centerGlowGeometry, centerGlowMaterial);
        rightCenterGlow.rotation.x = -Math.PI / 2;
        rightCenterGlow.position.set(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_WIDTH / 2.5, 0.01, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(rightCenterGlow);
        dividersRef.current = dividers;
        return road;
    }
    // Create a neon holographic tree decoration
    function createTree() {
        const tree = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Neon tree trunk
        const trunkGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.1, 0.15, 2, 6);
        const trunkMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE,
            transparent: true,
            opacity: 0.8
        });
        const trunk = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](trunkGeometry, trunkMaterial);
        trunk.position.y = 1;
        tree.add(trunk);
        // Wireframe trunk for holographic effect
        const trunkWireGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.11, 0.16, 2, 6);
        const trunkWireMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK,
            wireframe: true
        });
        const trunkWire = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](trunkWireGeometry, trunkWireMaterial);
        trunkWire.position.y = 1;
        tree.add(trunkWire);
        // Neon foliage - geometric shapes
        const foliageColors = [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_GREEN,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW
        ];
        const foliageColor = foliageColors[Math.floor(Math.random() * foliageColors.length)];
        // Diamond-shaped foliage
        const foliageGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OctahedronGeometry"](0.7, 0);
        const foliageMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: foliageColor,
            transparent: true,
            opacity: 0.6
        });
        const foliage = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](foliageGeometry, foliageMaterial);
        foliage.position.y = 2.5;
        foliage.scale.set(1, 1.5, 1);
        tree.add(foliage);
        // Foliage wireframe
        const foliageWireMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: foliageColor,
            wireframe: true
        });
        const foliageWire = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](foliageGeometry, foliageWireMaterial);
        foliageWire.position.y = 2.5;
        foliageWire.scale.set(1.05, 1.55, 1.05);
        tree.add(foliageWire);
        // Point light for glow
        const treeLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](foliageColor, 0.5, 3);
        treeLight.position.y = 2.5;
        tree.add(treeLight);
        return tree;
    }
    // Create a neon street lamp
    function createStreetLamp() {
        const lamp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Neon pole
        const poleGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.05, 0.05, 3, 8);
        const poleMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE
        });
        const pole = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](poleGeometry, poleMaterial);
        pole.position.y = 1.5;
        lamp.add(pole);
        // Lamp head - glowing ring
        const lampRingGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.25, 0.05, 8, 16);
        const lampRingMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN
        });
        const lampRing = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](lampRingGeometry, lampRingMaterial);
        lampRing.rotation.x = Math.PI / 2;
        lampRing.position.y = 3;
        lamp.add(lampRing);
        // Inner light sphere
        const lightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.15, 8, 8);
        const lightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW
        });
        const light = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](lightGeometry, lightMaterial);
        light.position.y = 3;
        lamp.add(light);
        // Point light
        const pointLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN, 1, 5);
        pointLight.position.y = 3;
        lamp.add(pointLight);
        // Neon strips on pole
        for(let i = 0; i < 3; i++){
            const stripGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.02, 0.3, 0.02);
            const stripMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
            });
            const strip = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](stripGeometry, stripMaterial);
            strip.position.y = 0.5 + i * 0.8;
            lamp.add(strip);
        }
        return lamp;
    }
    // Create neon roadside barrier
    function createFence() {
        const fence = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Neon posts
        const postGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.08, 1, 0.08);
        const postMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
        });
        const post1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeometry, postMaterial);
        post1.position.set(-0.4, 0.5, 0);
        fence.add(post1);
        const post2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeometry, postMaterial);
        post2.position.set(0.4, 0.5, 0);
        fence.add(post2);
        // Neon horizontal rails
        const railGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.9, 0.04, 0.04);
        const railMaterial1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN
        });
        const railMaterial2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW
        });
        const rail1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](railGeometry, railMaterial1);
        rail1.position.y = 0.35;
        fence.add(rail1);
        const rail2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](railGeometry, railMaterial2);
        rail2.position.y = 0.7;
        fence.add(rail2);
        // Point light for glow
        const fenceLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN, 0.3, 2);
        fenceLight.position.y = 0.5;
        fence.add(fenceLight);
        return fence;
    }
    // Add environment decorations to the scene
    function addEnvironmentDecorations(scene) {
        const decorationSpacing = 3; // Medium density: every 3 meters
        const decorationTypes = [
            'tree',
            'lamp',
            'fence',
            'tree'
        ]; // Pattern
        const roadSides = [
            -6,
            6
        ]; // Left and right sides of the road
        const decorations = [];
        for(let z = -10; z < __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH; z += decorationSpacing){
            roadSides.forEach((sideX, sideIndex)=>{
                const typeIndex = Math.floor((z / decorationSpacing + sideIndex) % decorationTypes.length);
                const type = decorationTypes[typeIndex];
                let decoration = null;
                switch(type){
                    case 'tree':
                        decoration = createTree();
                        break;
                    case 'lamp':
                        decoration = createStreetLamp();
                        break;
                    case 'fence':
                        decoration = createFence();
                        break;
                }
                if (decoration) {
                    decoration.position.set(sideX, 0, z);
                    // Add slight random rotation for variety
                    decoration.rotation.y = (Math.random() - 0.5) * 0.3;
                    scene.add(decoration);
                    decorations.push(decoration);
                }
            });
        }
        environmentDecorationsRef.current = decorations;
    }
    // Create traffic light
    function createTrafficLight() {
        const trafficLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Pole
        const poleGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.1, 0.1, 2, 8);
        const poleMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0x333333
        });
        const pole = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](poleGeometry, poleMaterial);
        pole.position.y = 1;
        trafficLight.add(pole);
        // Light box
        const boxGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.4, 1, 0.3);
        const boxMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0x222222
        });
        const box = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](boxGeometry, boxMaterial);
        box.position.y = 2.5;
        trafficLight.add(box);
        // Traffic lights (red, yellow, green)
        const lightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CircleGeometry"](0.12, 16);
        const lightPositions = [
            {
                y: 2.8,
                color: 0xff0000
            },
            {
                y: 2.5,
                color: 0xffff00
            },
            {
                y: 2.2,
                color: 0x00ff00
            }
        ];
        lightPositions.forEach((param, index)=>{
            let { y, color } = param;
            const lightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: color,
                transparent: true,
                opacity: index === 2 ? 1.0 : 0.3
            });
            const light = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](lightGeometry, lightMaterial);
            light.position.set(0, y, 0.16);
            trafficLight.add(light);
        });
        return trafficLight;
    }
    // Create road sign
    function createRoadSign(signType) {
        const sign = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Pole
        const poleGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.05, 0.05, 1.5, 8);
        const poleMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0x777777
        });
        const pole = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](poleGeometry, poleMaterial);
        pole.position.y = 0.75;
        sign.add(pole);
        // Sign board
        const boardGeometry = signType === 'speed' ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CircleGeometry"](0.3, 32) : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.5, 0.5, 0.05);
        const boardMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: signType === 'speed' ? 0xffffff : 0xffcc00
        });
        const board = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](boardGeometry, boardMaterial);
        board.position.y = 1.5;
        sign.add(board);
        // Red circle border for speed sign
        if (signType === 'speed') {
            const borderGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RingGeometry"](0.28, 0.32, 32);
            const borderMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0xff0000,
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
            });
            const border = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](borderGeometry, borderMaterial);
            border.position.set(0, 1.5, 0.01);
            sign.add(border);
        }
        return sign;
    }
    // Add road scene elements
    function addRoadSceneElements(scene) {
        const elements = [];
        // Add traffic lights at specific positions
        const trafficLightPositions = [
            {
                x: -5,
                z: 15
            },
            {
                x: 5,
                z: 15
            },
            {
                x: -5,
                z: 35
            },
            {
                x: 5,
                z: 35
            },
            {
                x: -5,
                z: 55
            },
            {
                x: 5,
                z: 55
            }
        ];
        trafficLightPositions.forEach((param)=>{
            let { x, z } = param;
            const trafficLight = createTrafficLight();
            trafficLight.position.set(x, 0, z);
            scene.add(trafficLight);
            elements.push(trafficLight);
        });
        // Add crosswalks as groups that can be moved
        const crosswalkPositions = [
            10,
            30,
            50
        ];
        crosswalkPositions.forEach((z)=>{
            const crosswalk = createCrosswalkGroup(z);
            scene.add(crosswalk);
            elements.push(crosswalk);
        });
        // Add road signs
        const signPositions = [
            {
                x: -5.5,
                z: 5,
                type: 'speed'
            },
            {
                x: 5.5,
                z: 20,
                type: 'warning'
            },
            {
                x: -5.5,
                z: 40,
                type: 'speed'
            },
            {
                x: 5.5,
                z: 60,
                type: 'warning'
            }
        ];
        signPositions.forEach((param)=>{
            let { x, z, type } = param;
            const sign = createRoadSign(type);
            sign.position.set(x, 0, z);
            scene.add(sign);
            elements.push(sign);
        });
        roadSceneElementsRef.current = elements;
    }
    // Create crosswalk as a movable group
    function createCrosswalkGroup(baseZ) {
        const crosswalk = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        const stripeWidth = 0.8;
        const stripeLength = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH;
        const numStripes = 8;
        const spacing = 0.4;
        for(let i = 0; i < numStripes; i++){
            const stripeGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](stripeLength, stripeWidth);
            const stripeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0xffffff,
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
            });
            const stripe = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](stripeGeometry, stripeMaterial);
            stripe.rotation.x = -Math.PI / 2;
            stripe.position.set(0, 0.03, i * (stripeWidth + spacing));
            crosswalk.add(stripe);
        }
        crosswalk.position.z = baseZ;
        return crosswalk;
    }
    // Create player car - Bright Cyberpunk style with vibrant neon
    function createCar() {
        const car = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Car body - vibrant neon blue with glow
        const bodyGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.depth);
        const bodyMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: 0x1a1a4e
        });
        const body = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bodyGeometry, bodyMaterial);
        body.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height / 2;
        car.add(body);
        // Wireframe overlay for tech look
        const bodyWireGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width + 0.02, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height + 0.02, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.depth + 0.02);
        const bodyWireMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            wireframe: true
        });
        const bodyWire = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bodyWireGeometry, bodyWireMaterial);
        bodyWire.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height / 2;
        car.add(bodyWire);
        // Bright neon body edge lines
        const edgePositions = [
            {
                x: -__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width / 2,
                y: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height / 2,
                z: 0
            },
            {
                x: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width / 2,
                y: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height / 2,
                z: 0
            },
            {
                x: 0,
                y: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height,
                z: 0
            }
        ];
        edgePositions.forEach((pos, i)=>{
            const edgeGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.05, 0.05, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.depth);
            const edgeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: i === 2 ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN
            });
            const edge = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](edgeGeometry, edgeMaterial);
            edge.position.set(pos.x, pos.y, pos.z);
            car.add(edge);
        });
        // Car roof
        const roofGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width * 0.7, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height * 0.6, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.depth * 0.5);
        const roofMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: 0x2a2a6e
        });
        const roof = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](roofGeometry, roofMaterial);
        roof.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height + 0.15;
        roof.position.z = -0.2;
        car.add(roof);
        // Windshield - bright cyan tinted
        const windshieldGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width * 0.68, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height * 0.5, 0.05);
        const glassMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            transparent: true,
            opacity: 0.5
        });
        const windshield = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](windshieldGeometry, glassMaterial);
        windshield.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height + 0.1;
        windshield.position.z = 0.3;
        car.add(windshield);
        // Rear window
        const rearWindow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](windshieldGeometry, glassMaterial);
        rearWindow.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height + 0.1;
        rearWindow.position.z = -0.7;
        car.add(rearWindow);
        // Headlights - bright yellow neon
        const headlightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.25, 0.12, 0.1);
        const headlightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW
        });
        const leftHeadlight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](headlightGeometry, headlightMaterial);
        leftHeadlight.position.set(-0.4, 0.35, 1.05);
        car.add(leftHeadlight);
        const rightHeadlight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](headlightGeometry, headlightMaterial);
        rightHeadlight.position.set(0.4, 0.35, 1.05);
        car.add(rightHeadlight);
        // Headlight glow - brighter
        const headlightGlow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW, 1, 5);
        headlightGlow.position.set(0, 0.35, 1.5);
        car.add(headlightGlow);
        // Taillights - bright pink
        const taillightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.25, 0.12, 0.08);
        const taillightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
        });
        const leftTaillight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](taillightGeometry, taillightMaterial);
        leftTaillight.position.set(-0.4, 0.35, -1.04);
        car.add(leftTaillight);
        const rightTaillight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](taillightGeometry, taillightMaterial);
        rightTaillight.position.set(0.4, 0.35, -1.04);
        car.add(rightTaillight);
        // Taillight glow - brighter
        const taillightGlow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK, 0.8, 4);
        taillightGlow.position.set(0, 0.35, -1.5);
        car.add(taillightGlow);
        // Front bumper with bright neon strip
        const bumperGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width + 0.1, 0.15, 0.2);
        const bumperMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: 0x1a1a3e
        });
        const frontBumper = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bumperGeometry, bumperMaterial);
        frontBumper.position.set(0, 0.15, 1.1);
        car.add(frontBumper);
        // Front neon strip - yellow
        const frontNeonGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width, 0.08, 0.08);
        const frontNeonMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW
        });
        const frontNeon = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](frontNeonGeometry, frontNeonMaterial);
        frontNeon.position.set(0, 0.08, 1.15);
        car.add(frontNeon);
        // Rear bumper
        const rearBumper = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bumperGeometry, bumperMaterial);
        rearBumper.position.set(0, 0.15, -1.1);
        car.add(rearBumper);
        // Rear neon strip - pink
        const rearNeonMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
        });
        const rearNeon = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](frontNeonGeometry, rearNeonMaterial);
        rearNeon.position.set(0, 0.08, -1.15);
        car.add(rearNeon);
        // Bright underglow
        const underglowGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width * 1.2, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.depth * 1.2);
        const underglowMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            transparent: true,
            opacity: 0.4,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
        });
        const underglow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](underglowGeometry, underglowMaterial);
        underglow.rotation.x = -Math.PI / 2;
        underglow.position.y = 0.02;
        car.add(underglow);
        // Strong underglow light
        const underglowLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN, 1.5, 4);
        underglowLight.position.set(0, 0.1, 0);
        car.add(underglowLight);
        // Wheels with bright neon rims
        const wheelGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.2, 0.2, 0.15, 16);
        const wheelMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: 0x1a1a2e
        });
        const rimGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.15, 0.15, 0.16, 8);
        const rimMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE
        });
        const wheelPositions = [
            {
                x: -0.5,
                z: 0.6
            },
            {
                x: 0.5,
                z: 0.6
            },
            {
                x: -0.5,
                z: -0.6
            },
            {
                x: 0.5,
                z: -0.6
            }
        ];
        wheelPositions.forEach((pos)=>{
            const wheel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, 0.2, pos.z);
            car.add(wheel);
            const rim = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](rimGeometry, rimMaterial);
            rim.rotation.z = Math.PI / 2;
            rim.position.set(pos.x, 0.2, pos.z);
            car.add(rim);
        });
        return car;
    }
    // Create obstacle - Cyberpunk style
    function createObstacle(lane) {
        const obstacle = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        const obstacleType = Math.random();
        if (obstacleType < 0.4) {
            // Cyberpunk car obstacle - dark with neon accents
            const bodyGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](1.2, 0.7, 2);
            const bodyMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: 0x0a0a15,
                metalness: 0.8,
                roughness: 0.2
            });
            const body = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bodyGeometry, bodyMaterial);
            body.position.y = 0.35;
            obstacle.add(body);
            // Car roof
            const roofGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.9, 0.4, 1);
            const roof = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](roofGeometry, bodyMaterial);
            roof.position.y = 0.75;
            roof.position.z = -0.2;
            obstacle.add(roof);
            // Neon edge lines on body
            const neonEdgeGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.02, 0.02, 2);
            const neonEdgeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE
            });
            [
                -0.6,
                0.6
            ].forEach((x)=>{
                const edge = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](neonEdgeGeometry, neonEdgeMaterial);
                edge.position.set(x, 0.35, 0);
                obstacle.add(edge);
            });
            // Windows (neon tinted)
            const windowGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.88, 0.35, 0.05);
            const windowMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE,
                transparent: true,
                opacity: 0.3
            });
            const rearWindow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](windowGeometry, windowMaterial);
            rearWindow.position.y = 0.75;
            rearWindow.position.z = -0.72;
            obstacle.add(rearWindow);
            // Neon taillights
            const taillightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.15, 0.08, 0.05);
            const taillightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
            });
            [
                -0.4,
                0.4
            ].forEach((x)=>{
                const taillight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](taillightGeometry, taillightMaterial);
                taillight.position.set(x, 0.35, -1.02);
                obstacle.add(taillight);
            });
            // Wheels with neon rims
            const wheelGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.18, 0.18, 0.12, 8);
            const wheelMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: 0x0a0a0a
            });
            const rimGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.1, 0.1, 0.13, 8);
            const rimMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
            });
            const wheelPositions = [
                {
                    x: -0.5,
                    z: 0.6
                },
                {
                    x: 0.5,
                    z: 0.6
                },
                {
                    x: -0.5,
                    z: -0.6
                },
                {
                    x: 0.5,
                    z: -0.6
                }
            ];
            wheelPositions.forEach((pos)=>{
                const wheel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](wheelGeometry, wheelMaterial);
                wheel.rotation.z = Math.PI / 2;
                wheel.position.set(pos.x, 0.18, pos.z);
                obstacle.add(wheel);
                const rim = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](rimGeometry, rimMaterial);
                rim.rotation.z = Math.PI / 2;
                rim.position.set(pos.x, 0.18, pos.z);
                obstacle.add(rim);
            });
            // Add point light for glow
            const glowLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PURPLE, 0.3, 2);
            glowLight.position.set(0, 0.5, 0);
            obstacle.add(glowLight);
        } else if (obstacleType < 0.7) {
            // Holographic traffic cone - neon magenta with glow
            const coneGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConeGeometry"](0.35, 0.9, 8);
            const coneMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK,
                transparent: true,
                opacity: 0.8
            });
            const cone = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](coneGeometry, coneMaterial);
            cone.position.y = 0.45;
            obstacle.add(cone);
            // Wireframe overlay for holographic effect
            const wireframeGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConeGeometry"](0.36, 0.91, 8);
            const wireframeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
                wireframe: true
            });
            const wireframe = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](wireframeGeometry, wireframeMaterial);
            wireframe.position.y = 0.45;
            obstacle.add(wireframe);
            // Neon ring stripes
            const ringGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.25, 0.03, 8, 16);
            const ringMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN
            });
            [
                0.3,
                0.6
            ].forEach((yPos)=>{
                const ring = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](ringGeometry, ringMaterial);
                ring.rotation.x = Math.PI / 2;
                ring.position.y = yPos;
                obstacle.add(ring);
            });
            // Glowing base
            const baseGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.4, 0.4, 0.08, 8);
            const baseMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK,
                transparent: true,
                opacity: 0.6
            });
            const base = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](baseGeometry, baseMaterial);
            base.position.y = 0.04;
            obstacle.add(base);
            // Point light for glow
            const glowLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK, 0.5, 2);
            glowLight.position.set(0, 0.5, 0);
            obstacle.add(glowLight);
        } else {
            // Neon barrier/roadblock - holographic style
            const barrierGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            // Support posts with neon glow
            const postGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.1, 0.8, 0.1);
            const postMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: 0x0a0a15,
                metalness: 0.8,
                roughness: 0.2
            });
            const leftPost = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeometry, postMaterial);
            leftPost.position.set(-0.5, 0.4, 0);
            barrierGroup.add(leftPost);
            const rightPost = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeometry, postMaterial);
            rightPost.position.set(0.5, 0.4, 0);
            barrierGroup.add(rightPost);
            // Neon accent on posts
            const postNeonGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.02, 0.8, 0.02);
            const postNeonMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN
            });
            [
                -0.5,
                0.5
            ].forEach((x)=>{
                const neon = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postNeonGeometry, postNeonMaterial);
                neon.position.set(x, 0.4, 0.06);
                barrierGroup.add(neon);
            });
            // Holographic bar - glowing
            const barGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](1.1, 0.15, 0.15);
            const barMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_ORANGE,
                transparent: true,
                opacity: 0.8
            });
            const bar = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](barGeometry, barMaterial);
            bar.position.y = 0.5;
            barrierGroup.add(bar);
            // Alternating neon stripes
            for(let i = 0; i < 3; i++){
                const stripeGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.15, 0.16, 0.16);
                const stripeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                    color: i % 2 === 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_PINK
                });
                const stripe = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](stripeGeometry, stripeMaterial);
                stripe.position.set(-0.4 + i * 0.4, 0.5, 0);
                barrierGroup.add(stripe);
            }
            // Warning light on top
            const warningGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.08, 8, 8);
            const warningMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW
            });
            const warning = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](warningGeometry, warningMaterial);
            warning.position.set(0, 0.65, 0);
            barrierGroup.add(warning);
            // Point light for glow
            const glowLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_ORANGE, 0.4, 2);
            glowLight.position.set(0, 0.5, 0);
            barrierGroup.add(glowLight);
            obstacle.add(barrierGroup);
        }
        obstacle.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_POSITIONS[lane];
        obstacle.position.z = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].SPAWN_DISTANCE;
        return obstacle;
    }
    // Create coin - Cyberpunk holographic style
    function createCoin(lane) {
        const coinGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Main coin ring (Torus) - Neon yellow with glow
        const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SIZE, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SIZE * 0.2, 12, 24);
        const material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW,
            transparent: true,
            opacity: 0.9
        });
        const coinRing = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](geometry, material);
        coinGroup.add(coinRing);
        // Inner wireframe ring for holographic effect
        const innerRingGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SIZE * 0.7, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SIZE * 0.1, 8, 16);
        const innerRingMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            wireframe: true
        });
        const innerRing = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](innerRingGeometry, innerRingMaterial);
        coinGroup.add(innerRing);
        // Outer glow ring
        const glowRingGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SIZE * 1.2, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SIZE * 0.05, 8, 24);
        const glowRingMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW,
            transparent: true,
            opacity: 0.4
        });
        const glowRing = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](glowRingGeometry, glowRingMaterial);
        coinGroup.add(glowRing);
        // Inner digital symbol (instead of star) - credit symbol
        const symbolShape = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
        // Create a simple "C" shape for credits/crypto
        const r = 0.25;
        symbolShape.moveTo(r * 0.8, r * 0.6);
        symbolShape.quadraticCurveTo(r, 0, r * 0.8, -r * 0.6);
        symbolShape.quadraticCurveTo(0, -r, -r * 0.8, -r * 0.6);
        symbolShape.quadraticCurveTo(-r, 0, -r * 0.8, r * 0.6);
        symbolShape.quadraticCurveTo(0, r, r * 0.8, r * 0.6);
        const symbolGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShapeGeometry"](symbolShape);
        const symbolMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_CYAN,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"],
            transparent: true,
            opacity: 0.8
        });
        const symbol = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](symbolGeometry, symbolMaterial);
        coinGroup.add(symbol);
        // Add horizontal scan line effect
        for(let i = -2; i <= 2; i++){
            const lineGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](0.6, 0.02);
            const lineMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW,
                transparent: true,
                opacity: 0.3,
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
            });
            const line = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](lineGeometry, lineMaterial);
            line.position.y = i * 0.12;
            line.position.z = 0.01;
            coinGroup.add(line);
        }
        // Add point light for glow effect
        const pointLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].NEON_YELLOW, 0.8, 4);
        pointLight.position.set(0, 0, 0);
        coinGroup.add(pointLight);
        coinGroup.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_POSITIONS[lane];
        coinGroup.position.y = 1;
        coinGroup.position.z = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].SPAWN_DISTANCE;
        // Store initial Y position for floating animation
        coinGroup.baseY = 1;
        coinGroup.floatOffset = Math.random() * Math.PI * 2;
        return coinGroup;
    }
    // Handle obstacle collision
    const handleObstacleCollision = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameCanvas.useCallback[handleObstacleCollision]": (currentTime)=>{
            const settings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSettings"])();
            setIsShaking(true);
            setIsCameraShaking(true);
            cameraShakeStartTime.current = currentTime;
            setTimeout({
                "GameCanvas.useCallback[handleObstacleCollision]": ()=>{
                    setIsShaking(false);
                    setIsCameraShaking(false);
                }
            }["GameCanvas.useCallback[handleObstacleCollision]"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CRASH_SHAKE_DURATION);
            if (settings.sfxOn) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playCrashSound"])();
            }
            onCrash(internalScore, internalDistance);
        }
    }["GameCanvas.useCallback[handleObstacleCollision]"], [
        internalScore,
        internalDistance,
        onCrash
    ]);
    // Game loop
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameCanvas.useEffect": ()=>{
            if (gameState !== "playing" || countdown !== null) return;
            const scene = sceneRef.current;
            const camera = cameraRef.current;
            const renderer = rendererRef.current;
            const car = carRef.current;
            if (!scene || !camera || !renderer || !car) return;
            let localScore = internalScore;
            let localDistance = internalDistance;
            const animate = {
                "GameCanvas.useEffect.animate": (time)=>{
                    if (gameState !== "playing") return;
                    const delta = lastTimeRef.current ? (time - lastTimeRef.current) / 1000 : 0;
                    lastTimeRef.current = time;
                    // Move road dividers (visual scrolling effect)
                    const dividerSpacing = 5;
                    const totalLength = 15 * dividerSpacing; // numDividers * spacing
                    dividersRef.current.forEach({
                        "GameCanvas.useEffect.animate": (divider)=>{
                            divider.position.z -= delta * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].GAME_SPEED;
                            // Reset divider position when it goes behind the player
                            if (divider.position.z < -10) {
                                divider.position.z += totalLength;
                            }
                        }
                    }["GameCanvas.useEffect.animate"]);
                    // Move environment decorations (trees, lamps, fences)
                    const decorationTotalLength = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH + 10;
                    environmentDecorationsRef.current.forEach({
                        "GameCanvas.useEffect.animate": (decoration)=>{
                            decoration.position.z -= delta * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].GAME_SPEED;
                            // Reset position when it goes behind the player
                            if (decoration.position.z < -15) {
                                decoration.position.z += decorationTotalLength;
                            }
                        }
                    }["GameCanvas.useEffect.animate"]);
                    // Move road scene elements (traffic lights, crosswalks, signs)
                    roadSceneElementsRef.current.forEach({
                        "GameCanvas.useEffect.animate": (element)=>{
                            element.position.z -= delta * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].GAME_SPEED;
                            // Reset position when it goes behind the player
                            if (element.position.z < -15) {
                                element.position.z += decorationTotalLength;
                            }
                        }
                    }["GameCanvas.useEffect.animate"]);
                    // Move clouds (slower speed for parallax effect)
                    const cloudSpeed = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].GAME_SPEED * 0.3; // Clouds move slower
                    const cloudTotalLength = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH + 30;
                    cloudsRef.current.forEach({
                        "GameCanvas.useEffect.animate": (cloud)=>{
                            cloud.position.z -= delta * cloudSpeed;
                            // Reset position when it goes behind the player
                            if (cloud.position.z < -20) {
                                cloud.position.z += cloudTotalLength;
                                // Randomize x position slightly for variety
                                cloud.position.x += (Math.random() - 0.5) * 5;
                            }
                        }
                    }["GameCanvas.useEffect.animate"]);
                    // Spawn obstacles
                    if (time - lastSpawnRef.current.obstacle > __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].OBSTACLE_SPAWN_INTERVAL) {
                        const lane = Math.floor(Math.random() * 3);
                        const obstacle = createObstacle(lane);
                        scene.add(obstacle);
                        objectsRef.current.push({
                            mesh: obstacle,
                            lane,
                            type: "obstacle"
                        });
                        lastSpawnRef.current.obstacle = time;
                    }
                    // Spawn coins
                    if (time - lastSpawnRef.current.coin > __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SPAWN_INTERVAL) {
                        const lane = Math.floor(Math.random() * 3);
                        const coin = createCoin(lane);
                        scene.add(coin);
                        objectsRef.current.push({
                            mesh: coin,
                            lane,
                            type: "coin"
                        });
                        lastSpawnRef.current.coin = time;
                    }
                    // Update distance
                    if (time - lastDistanceRef.current > __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].DISTANCE_INCREMENT_INTERVAL) {
                        localDistance += 1;
                        setInternalDistance(localDistance);
                        setDistance(localDistance);
                        lastDistanceRef.current = time;
                    }
                    // Move objects toward player and check collisions
                    const objectsToRemove = [];
                    objectsRef.current.forEach({
                        "GameCanvas.useEffect.animate": (obj, index)=>{
                            obj.mesh.position.z -= delta * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].GAME_SPEED;
                            // Animate coins with rotation and floating
                            if (obj.type === "coin") {
                                obj.mesh.rotation.x += delta * 2;
                                obj.mesh.rotation.y += delta * 3;
                                // Floating animation (bobbing up and down)
                                const baseY = obj.mesh.baseY || 1;
                                const floatOffset = obj.mesh.floatOffset || 0;
                                obj.mesh.position.y = baseY + Math.sin(time * 0.002 + floatOffset) * 0.2;
                            }
                            // Check collision with car
                            const carBox = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Box3"]().setFromObject(car);
                            const objBox = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Box3"]().setFromObject(obj.mesh);
                            if (carBox.intersectsBox(objBox)) {
                                if (obj.type === "obstacle") {
                                    handleObstacleCollision(time);
                                    return;
                                } else {
                                    // Play coin sound
                                    const settings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSettings"])();
                                    if (settings.sfxOn) {
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playCoinSound"])();
                                    }
                                    localScore += __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SCORE;
                                    setInternalScore(localScore);
                                    setScore(localScore);
                                    objectsToRemove.push(index);
                                }
                            }
                            // Remove objects that passed the player
                            if (obj.mesh.position.z < __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].DESPAWN_DISTANCE) {
                                objectsToRemove.push(index);
                            }
                        }
                    }["GameCanvas.useEffect.animate"]);
                    // Remove collected/passed objects
                    objectsToRemove.sort({
                        "GameCanvas.useEffect.animate": (a, b)=>b - a
                    }["GameCanvas.useEffect.animate"]).forEach({
                        "GameCanvas.useEffect.animate": (index)=>{
                            const obj = objectsRef.current[index];
                            if (obj) {
                                scene.remove(obj.mesh);
                                disposeObject3D(obj.mesh);
                                objectsRef.current.splice(index, 1);
                            }
                        }
                    }["GameCanvas.useEffect.animate"]);
                    // Apply camera shake effect
                    if (isCameraShaking) {
                        const shakeElapsed = time - cameraShakeStartTime.current;
                        if (shakeElapsed < __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CRASH_SHAKE_DURATION) {
                            // Gradually decrease shake intensity
                            const intensity = 1 - shakeElapsed / __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CRASH_SHAKE_DURATION;
                            camera.position.x = (Math.random() - 0.5) * 0.3 * intensity;
                            camera.position.y = 8 + (Math.random() - 0.5) * 0.3 * intensity;
                        } else {
                            // Reset camera position
                            camera.position.x = 0;
                            camera.position.y = 8;
                        }
                    }
                    // Apply car shake effect
                    if (isShaking) {
                        car.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_POSITIONS[currentLane] + (Math.random() - 0.5) * 0.2;
                    } else {
                        // Smooth lane transition
                        const targetX = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_POSITIONS[currentLane];
                        car.position.x += (targetX - car.position.x) * 0.2;
                    }
                    renderer.render(scene, camera);
                    animationRef.current = requestAnimationFrame(animate);
                }
            }["GameCanvas.useEffect.animate"];
            animationRef.current = requestAnimationFrame(animate);
            return ({
                "GameCanvas.useEffect": ()=>{
                    if (animationRef.current) {
                        cancelAnimationFrame(animationRef.current);
                    }
                }
            })["GameCanvas.useEffect"];
        }
    }["GameCanvas.useEffect"], [
        gameState,
        countdown,
        currentLane,
        isShaking,
        isCameraShaking,
        handleObstacleCollision,
        setScore,
        setDistance,
        internalScore,
        internalDistance
    ]);
    // Render static scene when paused/crashed
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameCanvas.useEffect": ()=>{
            if (gameState === "paused" || gameState === "crashed") {
                const scene = sceneRef.current;
                const camera = cameraRef.current;
                const renderer = rendererRef.current;
                if (scene && camera && renderer) {
                    renderer.render(scene, camera);
                }
            }
        }
    }["GameCanvas.useEffect"], [
        gameState
    ]);
    // Countdown effect
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameCanvas.useEffect": ()=>{
            if (gameState !== "playing") return;
            if (countdown === null) return;
            if (countdown > 0) {
                // Play countdown beep
                const settings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSettings"])();
                if (settings.sfxOn) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resumeAudioContext"])();
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playCountdownSound"])(countdown === 1);
                }
                const timer = setTimeout({
                    "GameCanvas.useEffect.timer": ()=>{
                        setCountdown(countdown - 1);
                    }
                }["GameCanvas.useEffect.timer"], 1000);
                return ({
                    "GameCanvas.useEffect": ()=>clearTimeout(timer)
                })["GameCanvas.useEffect"];
            } else {
                // Play "GO" sound
                const settings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSettings"])();
                if (settings.sfxOn) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playCountdownSound"])(true);
                }
                setCountdown(null);
                lastTimeRef.current = 0;
                lastSpawnRef.current = {
                    obstacle: 0,
                    coin: 0
                };
                lastDistanceRef.current = 0;
            }
        }
    }["GameCanvas.useEffect"], [
        gameState,
        countdown
    ]);
    // Reset on retry
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameCanvas.useEffect": ()=>{
            if (gameState === "playing" && countdown === 3) {
                // Clear existing objects
                const scene = sceneRef.current;
                if (scene) {
                    objectsRef.current.forEach({
                        "GameCanvas.useEffect": (obj)=>{
                            scene.remove(obj.mesh);
                            disposeObject3D(obj.mesh);
                        }
                    }["GameCanvas.useEffect"]);
                    objectsRef.current = [];
                }
                setCurrentLane(1);
                setInternalScore(0);
                setInternalDistance(0);
                setIsShaking(false);
                setIsCameraShaking(false);
                // Reset car position
                if (carRef.current) {
                    carRef.current.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_POSITIONS[1];
                }
                // Reset camera position
                if (cameraRef.current) {
                    cameraRef.current.position.x = 0;
                    cameraRef.current.position.y = 8;
                }
            }
        }
    }["GameCanvas.useEffect"], [
        gameState
    ]);
    // Input handling
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameCanvas.useEffect": ()=>{
            const handleKeyDown = {
                "GameCanvas.useEffect.handleKeyDown": (e)=>{
                    if (gameState === "crashed") return;
                    if (e.key === "ArrowLeft") {
                        const settings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSettings"])();
                        if (settings.sfxOn) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playLaneChangeSound"])();
                        setCurrentLane({
                            "GameCanvas.useEffect.handleKeyDown": (prev)=>Math.min(2, prev + 1)
                        }["GameCanvas.useEffect.handleKeyDown"]);
                    } else if (e.key === "ArrowRight") {
                        const settings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSettings"])();
                        if (settings.sfxOn) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playLaneChangeSound"])();
                        setCurrentLane({
                            "GameCanvas.useEffect.handleKeyDown": (prev)=>Math.max(0, prev - 1)
                        }["GameCanvas.useEffect.handleKeyDown"]);
                    } else if (e.key === " ") {
                        e.preventDefault();
                        if (gameState === "playing" && countdown === null) {
                            onPause();
                        } else if (gameState === "paused") {
                            onResume();
                        }
                    }
                }
            }["GameCanvas.useEffect.handleKeyDown"];
            // Touch handling for mobile
            let touchStartX = 0;
            let touchCount = 0;
            const handleTouchStart = {
                "GameCanvas.useEffect.handleTouchStart": (e)=>{
                    touchCount = e.touches.length;
                    if (e.touches.length === 1) {
                        touchStartX = e.touches[0].clientX;
                    } else if (e.touches.length === 2) {
                        // Two-finger tap for pause
                        if (gameState === "playing" && countdown === null) {
                            onPause();
                        } else if (gameState === "paused") {
                            onResume();
                        }
                    }
                }
            }["GameCanvas.useEffect.handleTouchStart"];
            const handleTouchEnd = {
                "GameCanvas.useEffect.handleTouchEnd": (e)=>{
                    if (touchCount === 1 && gameState === "playing" && countdown === null) {
                        const touchEndX = e.changedTouches[0].clientX;
                        const diff = touchEndX - touchStartX;
                        if (Math.abs(diff) > 50) {
                            const settings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSettings"])();
                            if (settings.sfxOn) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playLaneChangeSound"])();
                            if (diff < 0) {
                                // Swipe left -> move car to the right on screen
                                setCurrentLane({
                                    "GameCanvas.useEffect.handleTouchEnd": (prev)=>Math.min(2, prev + 1)
                                }["GameCanvas.useEffect.handleTouchEnd"]);
                            } else {
                                // Swipe right -> move car to the left on screen
                                setCurrentLane({
                                    "GameCanvas.useEffect.handleTouchEnd": (prev)=>Math.max(0, prev - 1)
                                }["GameCanvas.useEffect.handleTouchEnd"]);
                            }
                        }
                    }
                }
            }["GameCanvas.useEffect.handleTouchEnd"];
            window.addEventListener("keydown", handleKeyDown);
            window.addEventListener("touchstart", handleTouchStart);
            window.addEventListener("touchend", handleTouchEnd);
            return ({
                "GameCanvas.useEffect": ()=>{
                    window.removeEventListener("keydown", handleKeyDown);
                    window.removeEventListener("touchstart", handleTouchStart);
                    window.removeEventListener("touchend", handleTouchEnd);
                }
            })["GameCanvas.useEffect"];
        }
    }["GameCanvas.useEffect"], [
        gameState,
        countdown,
        onPause,
        onResume
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "canvas-container scanlines",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: containerRef,
                className: "w-full h-full"
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1736,
                columnNumber: 13
            }, this),
            gameState !== "crashed" && countdown === null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                score: internalScore,
                distance: internalDistance
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1740,
                columnNumber: 17
            }, this),
            countdown !== null && countdown > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overlay cyberpunk-overlay",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "cyberpunk-countdown",
                        children: countdown
                    }, void 0, false, {
                        fileName: "[project]/components/GameCanvas.tsx",
                        lineNumber: 1746,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[var(--neon-pink)] font-mono text-sm mt-4 tracking-wider animate-pulse",
                        children: "// INITIALIZING //"
                    }, void 0, false, {
                        fileName: "[project]/components/GameCanvas.tsx",
                        lineNumber: 1747,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1745,
                columnNumber: 17
            }, this),
            gameState === "paused" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PauseOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                onResume: onResume
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1754,
                columnNumber: 40
            }, this),
            gameState === "crashed" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CrashOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                score: internalScore,
                distance: internalDistance,
                onRetry: onRetry
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1758,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameCanvas.tsx",
        lineNumber: 1735,
        columnNumber: 9
    }, this);
}
_s(GameCanvas, "dIhzVjCATg8e18NgNnD/2WKi0l8=");
_c = GameCanvas;
var _c;
__turbopack_context__.k.register(_c, "GameCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/GameCanvas.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/components/GameCanvas.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=_ac524059._.js.map