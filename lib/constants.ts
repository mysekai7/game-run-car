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

// Color palette from PRD (as hex numbers for ThreeJS)
export const COLORS = {
    CAR: 0xef4444, // Red
    ROAD: 0x4a4a4a, // Asphalt gray (day mode)
    LANE_DIVIDER: 0xffffff, // White (day mode)
    COIN: 0xffd700, // Gold
    OBSTACLE_CONE: 0xff6b35, // Orange-red
    OBSTACLE_CAR: 0x3b82f6, // Blue
    BACKGROUND: 0x87ceeb, // Sky blue (day mode)

    // Day scene environment colors
    SKY_TOP: 0x87ceeb, // Sky blue
    SKY_BOTTOM: 0xe0f6ff, // Light blue (horizon)
    GRASS: 0x7ec850, // Fresh green
    TREE_TRUNK: 0x8b4513, // Saddle brown
    TREE_LEAVES: 0x2d5016, // Dark green
    CLOUD: 0xffffff, // White
    ROAD_EDGE: 0xffeb3b, // Yellow road marking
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
