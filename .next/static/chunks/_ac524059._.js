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
        className: "hud",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hud-item",
                children: [
                    "SCORE: ",
                    score
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 11,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hud-item",
                children: [
                    "DISTANCE: ",
                    distance,
                    "m"
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 14,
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
        className: "overlay",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "pause-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "pause-title",
                className: "overlay-title",
                children: "PAUSED"
            }, void 0, false, {
                fileName: "[project]/components/PauseOverlay.tsx",
                lineNumber: 10,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onResume,
                className: "btn btn-primary mt-4",
                "aria-label": "Resume",
                autoFocus: true,
                children: "RESUME"
            }, void 0, false, {
                fileName: "[project]/components/PauseOverlay.tsx",
                lineNumber: 13,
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
        className: "overlay",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "crash-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "crash-title",
                className: "overlay-title text-[var(--color-danger)]",
                children: "CRASHED"
            }, void 0, false, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 51,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center mb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "overlay-subtitle",
                        children: [
                            "FINAL SCORE: ",
                            score
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 56,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[var(--color-text-secondary)]",
                        children: [
                            "DISTANCE: ",
                            distance,
                            "m"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 57,
                        columnNumber: 17
                    }, this),
                    score >= highScore && score > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[var(--color-primary)] mt-2 font-semibold",
                        children: "🏆 NEW HIGH SCORE!"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 59,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 55,
                columnNumber: 13
            }, this),
            !showSubmit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onRetry,
                        className: "btn btn-primary",
                        "aria-label": "Retry",
                        autoFocus: true,
                        children: "RETRY"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 65,
                        columnNumber: 21
                    }, this),
                    !saved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowSubmit(true),
                        className: "btn btn-accent",
                        "aria-label": "Submit Score",
                        children: "SUBMIT SCORE"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 74,
                        columnNumber: 25
                    }, this),
                    saved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[var(--color-primary)] text-center",
                        children: "Score saved!"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 83,
                        columnNumber: 25
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 64,
                columnNumber: 17
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "modal-content mt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block mb-2 text-[var(--color-text-primary)]",
                        children: "NAME (max 32 chars)"
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 88,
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
                        className: "w-full p-3 rounded-lg bg-[var(--color-surface)] text-[var(--color-text-primary)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)]",
                        placeholder: "Enter your name",
                        autoFocus: true
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 91,
                        columnNumber: 21
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "error-message",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 103,
                        columnNumber: 31
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3 mt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleSubmit,
                                className: "btn btn-accent flex-1",
                                "aria-label": "Save",
                                children: "SAVE"
                            }, void 0, false, {
                                fileName: "[project]/components/CrashOverlay.tsx",
                                lineNumber: 106,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowSubmit(false),
                                className: "btn btn-secondary flex-1",
                                "aria-label": "Cancel",
                                children: "CANCEL"
                            }, void 0, false, {
                                fileName: "[project]/components/CrashOverlay.tsx",
                                lineNumber: 109,
                                columnNumber: 25
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CrashOverlay.tsx",
                        lineNumber: 105,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CrashOverlay.tsx",
                lineNumber: 87,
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
            // Scene
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            scene.background = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].SKY_TOP);
            scene.fog = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fog"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].SKY_BOTTOM, 30, 80);
            sceneRef.current = scene;
            // Camera
            const camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](60, width / height, 0.1, 100);
            camera.position.set(0, 8, -8);
            camera.lookAt(0, 0, 10);
            cameraRef.current = camera;
            // Renderer
            const renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebGLRenderer"]({
                antialias: true
            });
            renderer.setSize(width, height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(renderer.domElement);
            rendererRef.current = renderer;
            // Lighting - Bright daylight
            const ambientLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AmbientLight"](0xffffff, 0.8);
            scene.add(ambientLight);
            // Sun (directional light)
            const directionalLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xffffee, 1.2);
            directionalLight.position.set(10, 20, -10);
            directionalLight.castShadow = false; // Disable for performance
            scene.add(directionalLight);
            // Hemisphere light for sky ambient
            const hemisphereLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HemisphereLight"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].SKY_TOP, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].GRASS, 0.4);
            scene.add(hemisphereLight);
            // Create sky gradient and clouds
            createSkyEnvironment(scene);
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
    // Create sky environment with clouds
    function createSkyEnvironment(scene) {
        // Create sky gradient backdrop (far plane)
        const skyGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](200, 100);
        const skyCanvas = document.createElement('canvas');
        skyCanvas.width = 256;
        skyCanvas.height = 256;
        const skyCtx = skyCanvas.getContext('2d');
        if (skyCtx) {
            const gradient = skyCtx.createLinearGradient(0, 0, 0, 256);
            gradient.addColorStop(0, '#87CEEB'); // Sky blue top
            gradient.addColorStop(0.6, '#B0E0E6'); // Powder blue middle
            gradient.addColorStop(1, '#E0F6FF'); // Light blue horizon
            skyCtx.fillStyle = gradient;
            skyCtx.fillRect(0, 0, 256, 256);
        }
        const skyTexture = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](skyCanvas);
        const skyMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            map: skyTexture,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
        });
        const skyBackdrop = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](skyGeometry, skyMaterial);
        skyBackdrop.position.set(0, 20, 50);
        scene.add(skyBackdrop);
        // Create clouds distributed along the road length for scrolling
        const clouds = [];
        for(let z = -10; z < __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH + 20; z += 12){
            // Create 2-3 clouds per row at different x positions
            const cloudConfigs = [
                {
                    x: -15 + Math.random() * 5,
                    y: 22 + Math.random() * 8,
                    scale: 0.8 + Math.random() * 0.5
                },
                {
                    x: 10 + Math.random() * 8,
                    y: 24 + Math.random() * 6,
                    scale: 0.7 + Math.random() * 0.6
                }
            ];
            cloudConfigs.forEach((config)=>{
                const cloud = createCloud();
                cloud.position.set(config.x, config.y, z + Math.random() * 10);
                cloud.scale.setScalar(config.scale);
                scene.add(cloud);
                clouds.push(cloud);
            });
        }
        cloudsRef.current = clouds;
    }
    // Create a simple stylized cloud
    function createCloud() {
        const cloud = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        const cloudMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].CLOUD,
            transparent: true,
            opacity: 0.9
        });
        // Create cloud puffs (overlapping spheres)
        const puffPositions = [
            {
                x: 0,
                y: 0,
                z: 0,
                scale: 1
            },
            {
                x: 0.8,
                y: 0.1,
                z: 0,
                scale: 0.8
            },
            {
                x: -0.8,
                y: 0.1,
                z: 0,
                scale: 0.8
            },
            {
                x: 0.4,
                y: 0.3,
                z: 0,
                scale: 0.6
            },
            {
                x: -0.4,
                y: 0.3,
                z: 0,
                scale: 0.6
            }
        ];
        puffPositions.forEach((pos)=>{
            const puffGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](1.5 * pos.scale, 8, 8);
            const puff = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](puffGeometry, cloudMaterial);
            puff.position.set(pos.x, pos.y, pos.z);
            cloud.add(puff);
        });
        return cloud;
    }
    // Create road with lanes
    function createRoad() {
        const road = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        const dividers = [];
        // Grass ground (sides of the road)
        const grassGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](60, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH + 20);
        const grassMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].GRASS
        });
        const grassMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](grassGeometry, grassMaterial);
        grassMesh.rotation.x = -Math.PI / 2;
        grassMesh.position.set(0, -0.01, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2);
        road.add(grassMesh);
        // Road surface
        const roadGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH);
        const roadMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].ROAD,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
        });
        const roadMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](roadGeometry, roadMaterial);
        roadMesh.rotation.x = -Math.PI / 2;
        roadMesh.position.set(0, 0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(roadMesh);
        // Road edge lines (yellow)
        const edgeLineGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](0.2, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH);
        const edgeLineMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].ROAD_EDGE
        });
        // Left edge line
        const leftEdge = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](edgeLineGeometry, edgeLineMaterial);
        leftEdge.rotation.x = -Math.PI / 2;
        leftEdge.position.set(-__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH / 2 + 0.1, 0.02, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(leftEdge);
        // Right edge line
        const rightEdge = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](edgeLineGeometry, edgeLineMaterial);
        rightEdge.rotation.x = -Math.PI / 2;
        rightEdge.position.set(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_WIDTH / 2 - 0.1, 0.02, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].ROAD_LENGTH / 2 - 5);
        road.add(rightEdge);
        // Lane dividers (white dashed lines)
        const dividerGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](0.15, 2.5);
        const dividerMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].LANE_DIVIDER
        });
        // Create multiple divider segments that will be animated
        const dividerSpacing = 5;
        const numDividers = 15; // Enough to cover visible road
        for(let i = 0; i < numDividers; i++){
            const z = -5 + i * dividerSpacing;
            // Left divider
            const leftDivider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](dividerGeometry, dividerMaterial);
            leftDivider.rotation.x = -Math.PI / 2;
            leftDivider.position.set(-__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_WIDTH / 2.5, 0.01, z);
            road.add(leftDivider);
            dividers.push(leftDivider);
            // Right divider
            const rightDivider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](dividerGeometry, dividerMaterial);
            rightDivider.rotation.x = -Math.PI / 2;
            rightDivider.position.set(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_WIDTH / 2.5, 0.01, z);
            road.add(rightDivider);
            dividers.push(rightDivider);
        }
        dividersRef.current = dividers;
        return road;
    }
    // Create a tree decoration
    function createTree() {
        const tree = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Tree trunk
        const trunkGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.15, 0.2, 1.5, 8);
        const trunkMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].TREE_TRUNK
        });
        const trunk = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](trunkGeometry, trunkMaterial);
        trunk.position.y = 0.75;
        tree.add(trunk);
        // Tree foliage (3 sphere layers)
        const foliageGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.6, 8, 8);
        const foliageMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].TREE_LEAVES
        });
        const foliage1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](foliageGeometry, foliageMaterial);
        foliage1.position.y = 1.5;
        tree.add(foliage1);
        const foliage2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](foliageGeometry, foliageMaterial);
        foliage2.position.y = 1.8;
        foliage2.scale.setScalar(0.8);
        tree.add(foliage2);
        const foliage3 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](foliageGeometry, foliageMaterial);
        foliage3.position.y = 2.1;
        foliage3.scale.setScalar(0.6);
        tree.add(foliage3);
        return tree;
    }
    // Create a street lamp
    function createStreetLamp() {
        const lamp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Pole
        const poleGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.08, 0.08, 2.5, 8);
        const poleMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0x555555,
            metalness: 0.8,
            roughness: 0.2
        });
        const pole = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](poleGeometry, poleMaterial);
        pole.position.y = 1.25;
        lamp.add(pole);
        // Lamp head (box shape)
        const lampHeadGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.3, 0.2, 0.3);
        const lampHeadMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0x333333
        });
        const lampHead = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](lampHeadGeometry, lampHeadMaterial);
        lampHead.position.y = 2.5;
        lamp.add(lampHead);
        // Light source (emissive)
        const lightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.25, 0.15, 0.25);
        const lightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: 0xffffcc
        });
        const light = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](lightGeometry, lightMaterial);
        light.position.y = 2.4;
        lamp.add(light);
        return lamp;
    }
    // Create roadside fence segment
    function createFence() {
        const fence = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        const postMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0xffffff
        });
        const railMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0xffffff
        });
        // Two posts
        const postGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.1, 0.8, 0.1);
        const post1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeometry, postMaterial);
        post1.position.set(-0.4, 0.4, 0);
        fence.add(post1);
        const post2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeometry, postMaterial);
        post2.position.set(0.4, 0.4, 0);
        fence.add(post2);
        // Horizontal rails
        const railGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.9, 0.05, 0.05);
        const rail1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](railGeometry, railMaterial);
        rail1.position.y = 0.3;
        fence.add(rail1);
        const rail2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](railGeometry, railMaterial);
        rail2.position.y = 0.6;
        fence.add(rail2);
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
    // Create player car
    function createCar() {
        const car = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Car body
        const bodyGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.depth);
        const bodyMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].CAR,
            metalness: 0.6,
            roughness: 0.4
        });
        const body = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bodyGeometry, bodyMaterial);
        body.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height / 2;
        car.add(body);
        // Car roof (smaller box on top)
        const roofGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width * 0.7, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height * 0.6, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.depth * 0.5);
        const roof = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](roofGeometry, bodyMaterial);
        roof.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height + 0.15;
        roof.position.z = -0.2;
        car.add(roof);
        // Windshield (front)
        const windshieldGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width * 0.68, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.height * 0.5, 0.05);
        const glassMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0x88ccff,
            transparent: true,
            opacity: 0.4,
            metalness: 0.9,
            roughness: 0.1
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
        // Headlights (front)
        const headlightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.15, 0.15, 0.1);
        const headlightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: 0xffffee
        });
        const leftHeadlight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](headlightGeometry, headlightMaterial);
        leftHeadlight.position.set(-0.45, 0.35, 1.05);
        car.add(leftHeadlight);
        const rightHeadlight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](headlightGeometry, headlightMaterial);
        rightHeadlight.position.set(0.45, 0.35, 1.05);
        car.add(rightHeadlight);
        // Taillights (rear)
        const taillightGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.15, 0.15, 0.08);
        const taillightMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: 0xff0000
        });
        const leftTaillight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](taillightGeometry, taillightMaterial);
        leftTaillight.position.set(-0.45, 0.35, -1.04);
        car.add(leftTaillight);
        const rightTaillight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](taillightGeometry, taillightMaterial);
        rightTaillight.position.set(0.45, 0.35, -1.04);
        car.add(rightTaillight);
        // Front bumper
        const bumperGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].CAR_SIZE.width + 0.1, 0.15, 0.2);
        const bumperMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0x333333,
            metalness: 0.7,
            roughness: 0.3
        });
        const frontBumper = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bumperGeometry, bumperMaterial);
        frontBumper.position.set(0, 0.15, 1.1);
        car.add(frontBumper);
        // Rear bumper
        const rearBumper = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](bumperGeometry, bumperMaterial);
        rearBumper.position.set(0, 0.15, -1.1);
        car.add(rearBumper);
        // Wheels (improved with rims)
        const wheelGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.2, 0.2, 0.15, 16);
        const wheelMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0x222222,
            metalness: 0.3,
            roughness: 0.8
        });
        // Rim geometry
        const rimGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.12, 0.12, 0.16, 8);
        const rimMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: 0xcccccc,
            metalness: 0.9,
            roughness: 0.2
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
            // Wheel tire
            const wheel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, 0.2, pos.z);
            car.add(wheel);
            // Wheel rim
            const rim = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](rimGeometry, rimMaterial);
            rim.rotation.z = Math.PI / 2;
            rim.position.set(pos.x, 0.2, pos.z);
            car.add(rim);
        });
        return car;
    }
    // Create obstacle
    function createObstacle(lane) {
        const obstacle = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        const obstacleType = Math.random();
        if (obstacleType < 0.4) {
            // Static car obstacle (improved)
            const bodyGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](1.2, 0.7, 2);
            const bodyMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].OBSTACLE_CAR,
                metalness: 0.5,
                roughness: 0.5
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
            // Windows (transparent)
            const windowGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.88, 0.35, 0.05);
            const windowMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: 0x88ccff,
                transparent: true,
                opacity: 0.3
            });
            const rearWindow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](windowGeometry, windowMaterial);
            rearWindow.position.y = 0.75;
            rearWindow.position.z = -0.72;
            obstacle.add(rearWindow);
            // Simple wheels
            const wheelGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.18, 0.18, 0.12, 8);
            const wheelMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: 0x222222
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
            });
        } else if (obstacleType < 0.7) {
            // Traffic cone (improved with stripes)
            const coneGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConeGeometry"](0.35, 0.9, 8);
            const coneMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].OBSTACLE_CONE
            });
            const cone = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](coneGeometry, coneMaterial);
            cone.position.y = 0.45;
            obstacle.add(cone);
            // White stripes on cone
            const stripeGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RingGeometry"](0.25, 0.3, 8);
            const stripeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0xffffff,
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
            });
            [
                0.3,
                0.6
            ].forEach((yPos)=>{
                const stripe = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](stripeGeometry, stripeMaterial);
                stripe.rotation.x = Math.PI / 2;
                stripe.position.y = yPos;
                obstacle.add(stripe);
            });
            // Cone base
            const baseGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.4, 0.4, 0.05, 8);
            const baseMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: 0x222222
            });
            const base = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](baseGeometry, baseMaterial);
            base.position.y = 0.025;
            obstacle.add(base);
        } else {
            // Barrier/roadblock
            const barrierGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            // Support posts
            const postGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.1, 0.8, 0.1);
            const postMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: 0xcccccc
            });
            const leftPost = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeometry, postMaterial);
            leftPost.position.set(-0.5, 0.4, 0);
            barrierGroup.add(leftPost);
            const rightPost = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](postGeometry, postMaterial);
            rightPost.position.set(0.5, 0.4, 0);
            barrierGroup.add(rightPost);
            // Striped bar
            const barGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](1.1, 0.15, 0.15);
            const barMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                color: 0xff6b35
            });
            const bar = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](barGeometry, barMaterial);
            bar.position.y = 0.5;
            barrierGroup.add(bar);
            // White stripes on bar
            for(let i = 0; i < 3; i++){
                const stripeGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](0.15, 0.16, 0.16);
                const stripeMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                    color: 0xffffff
                });
                const stripe = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](stripeGeometry, stripeMaterial);
                stripe.position.set(-0.4 + i * 0.4, 0.5, 0);
                barrierGroup.add(stripe);
            }
            obstacle.add(barrierGroup);
        }
        obstacle.position.x = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].LANE_POSITIONS[lane];
        obstacle.position.z = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].SPAWN_DISTANCE;
        return obstacle;
    }
    // Create coin
    function createCoin(lane) {
        const coinGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
        // Main coin ring (Torus)
        const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SIZE, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_CONFIG"].COIN_SIZE * 0.25, 12, 24);
        const material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLORS"].COIN,
            metalness: 1.0,
            roughness: 0.1,
            emissive: 0xffaa00,
            emissiveIntensity: 0.3
        });
        const coinRing = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](geometry, material);
        coinGroup.add(coinRing);
        // Inner star decoration
        const starShape = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
        const starPoints = 5;
        const outerRadius = 0.3;
        const innerRadius = 0.15;
        for(let i = 0; i < starPoints * 2; i++){
            const angle = i * Math.PI / starPoints;
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            if (i === 0) {
                starShape.moveTo(x, y);
            } else {
                starShape.lineTo(x, y);
            }
        }
        starShape.closePath();
        const starGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShapeGeometry"](starShape);
        const starMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: 0xffd700,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
        });
        const star = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](starGeometry, starMaterial);
        coinGroup.add(star);
        // Add point light for glow effect
        const pointLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](0xffd700, 0.5, 3);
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
        className: "canvas-container",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: containerRef,
                className: "w-full h-full"
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1310,
                columnNumber: 13
            }, this),
            gameState !== "crashed" && countdown === null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                score: internalScore,
                distance: internalDistance
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1314,
                columnNumber: 17
            }, this),
            countdown !== null && countdown > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overlay",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "countdown",
                    children: countdown
                }, void 0, false, {
                    fileName: "[project]/components/GameCanvas.tsx",
                    lineNumber: 1320,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1319,
                columnNumber: 17
            }, this),
            gameState === "paused" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PauseOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                onResume: onResume
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1325,
                columnNumber: 40
            }, this),
            gameState === "crashed" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CrashOverlay$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                score: internalScore,
                distance: internalDistance,
                onRetry: onRetry
            }, void 0, false, {
                fileName: "[project]/components/GameCanvas.tsx",
                lineNumber: 1329,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameCanvas.tsx",
        lineNumber: 1309,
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