// Game configuration constants from PRD
export const GAME_CONFIG = {
    // Lane configuration
    LANE_COUNT: 3,
    LANE_WIDTH: 2.5,
    LANE_POSITIONS: [-2.5, 0, 2.5], // Left, Center, Right

    // Road dimensions
    ROAD_LENGTH: 50,
    ROAD_WIDTH: 9,

    // Speed and timing
    GAME_SPEED: 15, // Units per second
    OBSTACLE_SPAWN_INTERVAL: 1750, // ms
    COIN_SPAWN_INTERVAL: 2500, // ms
    DISTANCE_INCREMENT_INTERVAL: 250, // ms (4 units per second)

    // Scoring
    COIN_SCORE: 10,

    // Animation durations
    CRASH_SHAKE_DURATION: 600, // ms
    LANE_CHANGE_DURATION: 150, // ms
    COUNTDOWN_DURATION: 3000, // ms

    // Object dimensions
    CAR_SIZE: { width: 1.2, height: 0.6, depth: 2 },
    OBSTACLE_SIZE: { width: 1.2, height: 1.2, depth: 2 },
    COIN_SIZE: 0.5,

    // Spawn distance
    SPAWN_DISTANCE: 40,
    DESPAWN_DISTANCE: -10,
};

// Color palette - Bright Cyberpunk Theme
export const COLORS = {
    // Main elements
    CAR: 0x00ffff, // Neon cyan
    CAR_ACCENT: 0xff00ff, // Neon magenta
    ROAD: 0x1a1a3e, // Dark purple-blue road
    LANE_DIVIDER: 0x00ffff, // Neon cyan
    COIN: 0xffff00, // Neon yellow
    OBSTACLE_CONE: 0xff00ff, // Neon magenta
    OBSTACLE_CAR: 0x9d00ff, // Neon purple
    BACKGROUND: 0x1a0a3e, // Purple-blue background

    // Bright Cyberpunk sky colors
    SKY_TOP: 0x0f0a2e, // Deep purple
    SKY_MIDDLE: 0x2d1b6e, // Bright purple
    SKY_BOTTOM: 0xff6b9d, // Pink horizon
    GROUND: 0x1a1a3e, // Dark purple ground

    // Neon Colors (Brighter)
    NEON_PINK: 0xff1493, // Deep pink (brighter)
    NEON_CYAN: 0x00ffff, // Cyan
    NEON_PURPLE: 0xbf00ff, // Bright purple
    NEON_BLUE: 0x00bfff, // Deep sky blue
    NEON_GREEN: 0x39ff14, // Neon green
    NEON_YELLOW: 0xffff00, // Yellow
    NEON_ORANGE: 0xff6600, // Orange
    NEON_RED: 0xff073a, // Neon red

    // Building colors (Brighter)
    BUILDING_DARK: 0x1a1a4e, // Dark blue-purple
    BUILDING_ACCENT: 0x2a2a6e, // Lighter purple
    WINDOW_GLOW: 0x00ffff, // Cyan windows

    // Road elements (Brighter)
    ROAD_EDGE: 0xff00ff, // Magenta road edge
    ROAD_CENTER: 0x00ffff, // Cyan center line
    ROAD_SURFACE: 0x2a1a4e, // Purple road surface

    // Legacy (for compatibility)
    GRASS: 0x1a1a3e, // Dark purple ground
    TREE_TRUNK: 0x4a2a6e,
    TREE_LEAVES: 0x39ff14,
    CLOUD: 0xff6b9d,
};

// LocalStorage keys
export const STORAGE_KEYS = {
    SETTINGS: "play-run-car-settings",
    HIGH_SCORE: "play-run-car-high-score",
};

// Default settings
export const DEFAULT_SETTINGS = {
    musicOn: true,
    sfxOn: true,
};
