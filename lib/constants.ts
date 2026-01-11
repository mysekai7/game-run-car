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

// Color palette - Cyberpunk Theme
export const COLORS = {
    // Main elements
    CAR: 0x00ffff, // Neon cyan
    CAR_ACCENT: 0xff00ff, // Neon magenta
    ROAD: 0x0a0a0f, // Very dark blue-black
    LANE_DIVIDER: 0x00ffff, // Neon cyan
    COIN: 0xffff00, // Neon yellow
    OBSTACLE_CONE: 0xff00ff, // Neon magenta
    OBSTACLE_CAR: 0x9d00ff, // Neon purple
    BACKGROUND: 0x0a0a1a, // Dark blue-black

    // Cyberpunk environment colors
    SKY_TOP: 0x0a0a1a, // Dark night sky
    SKY_MIDDLE: 0x1a0a2e, // Dark purple
    SKY_BOTTOM: 0x2d1b4e, // Purple horizon glow
    GROUND: 0x0a0a0f, // Very dark
    NEON_PINK: 0xff00ff, // Magenta
    NEON_CYAN: 0x00ffff, // Cyan
    NEON_PURPLE: 0x9d00ff, // Purple
    NEON_BLUE: 0x0080ff, // Electric blue
    NEON_GREEN: 0x00ff00, // Matrix green
    NEON_YELLOW: 0xffff00, // Yellow
    NEON_ORANGE: 0xff6600, // Orange

    // Building colors
    BUILDING_DARK: 0x0a0a15, // Dark building base
    BUILDING_ACCENT: 0x1a1a2e, // Slightly lighter
    WINDOW_GLOW: 0x00ffff, // Cyan windows

    // Road elements
    ROAD_EDGE: 0xff00ff, // Magenta road edge
    ROAD_CENTER: 0x00ffff, // Cyan center line

    // Legacy (for compatibility)
    GRASS: 0x0a0a0f,
    TREE_TRUNK: 0x1a1a2e,
    TREE_LEAVES: 0x00ff00,
    CLOUD: 0x1a0a2e,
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
