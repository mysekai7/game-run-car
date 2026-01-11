"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import * as THREE from "three";
import { GAME_CONFIG, COLORS } from "@/lib/constants";
import { getSettings } from "@/lib/storage";
import { playCoinSound, playCrashSound, playCountdownSound, playLaneChangeSound, resumeAudioContext } from "@/lib/audio";
import type { GameState } from "@/app/page";
import GameHUD from "./GameHUD";
import PauseOverlay from "./PauseOverlay";
import CrashOverlay from "./CrashOverlay";

interface GameCanvasProps {
    gameState: GameState;
    onPause: () => void;
    onResume: () => void;
    onCrash: (score: number, distance: number) => void;
    onRetry: () => void;
    score: number;
    distance: number;
    setScore: (score: number | ((prev: number) => number)) => void;
    setDistance: (distance: number | ((prev: number) => number)) => void;
}

interface GameObject {
    mesh: THREE.Mesh;
    lane: number;
    type: "obstacle" | "coin";
}

export default function GameCanvas({
    gameState,
    onPause,
    onResume,
    onCrash,
    onRetry,
    score,
    distance,
    setScore,
    setDistance,
}: GameCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const carRef = useRef<THREE.Group | null>(null);
    const roadRef = useRef<THREE.Group | null>(null);
    const dividersRef = useRef<THREE.Mesh[]>([]);
    const objectsRef = useRef<GameObject[]>([]);
    const animationRef = useRef<number | null>(null);
    const lastTimeRef = useRef<number>(0);
    const lastSpawnRef = useRef<{ obstacle: number; coin: number }>({
        obstacle: 0,
        coin: 0,
    });
    const lastDistanceRef = useRef<number>(0);
    const roadOffsetRef = useRef<number>(0);

    const [currentLane, setCurrentLane] = useState(1); // 0=left, 1=center, 2=right
    const [countdown, setCountdown] = useState<number | null>(3);
    const [isShaking, setIsShaking] = useState(false);
    const [internalScore, setInternalScore] = useState(0);
    const [internalDistance, setInternalDistance] = useState(0);

    // Initialize ThreeJS scene
    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;
        const width = container.clientWidth;
        const height = container.clientHeight;

        // Scene
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(COLORS.BACKGROUND);
        scene.fog = new THREE.Fog(COLORS.BACKGROUND, 20, 50);
        sceneRef.current = scene;

        // Camera
        const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
        camera.position.set(0, 8, -8);
        camera.lookAt(0, 0, 10);
        cameraRef.current = camera;

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, -5);
        scene.add(directionalLight);

        // Create road
        const road = createRoad();
        scene.add(road);
        roadRef.current = road;

        // Create car
        const car = createCar();
        car.position.set(GAME_CONFIG.LANE_POSITIONS[1], 0.3, 0);
        scene.add(car);
        carRef.current = car;

        // Handle resize
        const handleResize = () => {
            const newWidth = container.clientWidth;
            const newHeight = container.clientHeight;
            camera.aspect = newWidth / newHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(newWidth, newHeight);
        };
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            renderer.dispose();
            container.removeChild(renderer.domElement);
        };
    }, []);

    // Create road with lanes
    function createRoad(): THREE.Group {
        const road = new THREE.Group();
        const dividers: THREE.Mesh[] = [];

        // Road surface
        const roadGeometry = new THREE.PlaneGeometry(
            GAME_CONFIG.ROAD_WIDTH,
            GAME_CONFIG.ROAD_LENGTH
        );
        const roadMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.ROAD,
            side: THREE.DoubleSide,
        });
        const roadMesh = new THREE.Mesh(roadGeometry, roadMaterial);
        roadMesh.rotation.x = -Math.PI / 2;
        roadMesh.position.set(0, 0, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(roadMesh);

        // Lane dividers
        const dividerGeometry = new THREE.PlaneGeometry(0.15, 2.5);
        const dividerMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.LANE_DIVIDER,
        });

        // Create multiple divider segments that will be animated
        const dividerSpacing = 5;
        const numDividers = 15; // Enough to cover visible road

        for (let i = 0; i < numDividers; i++) {
            const z = -5 + i * dividerSpacing;

            // Left divider
            const leftDivider = new THREE.Mesh(dividerGeometry, dividerMaterial);
            leftDivider.rotation.x = -Math.PI / 2;
            leftDivider.position.set(-GAME_CONFIG.LANE_WIDTH / 2.5, 0.01, z);
            road.add(leftDivider);
            dividers.push(leftDivider);

            // Right divider
            const rightDivider = new THREE.Mesh(dividerGeometry, dividerMaterial);
            rightDivider.rotation.x = -Math.PI / 2;
            rightDivider.position.set(GAME_CONFIG.LANE_WIDTH / 2.5, 0.01, z);
            road.add(rightDivider);
            dividers.push(rightDivider);
        }

        dividersRef.current = dividers;
        return road;
    }

    // Create player car
    function createCar(): THREE.Group {
        const car = new THREE.Group();

        // Car body
        const bodyGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width,
            GAME_CONFIG.CAR_SIZE.height,
            GAME_CONFIG.CAR_SIZE.depth
        );
        const bodyMaterial = new THREE.MeshStandardMaterial({ color: COLORS.CAR });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = GAME_CONFIG.CAR_SIZE.height / 2;
        car.add(body);

        // Car roof (smaller box on top)
        const roofGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width * 0.7,
            GAME_CONFIG.CAR_SIZE.height * 0.6,
            GAME_CONFIG.CAR_SIZE.depth * 0.5
        );
        const roof = new THREE.Mesh(roofGeometry, bodyMaterial);
        roof.position.y = GAME_CONFIG.CAR_SIZE.height + 0.15;
        roof.position.z = -0.2;
        car.add(roof);

        // Wheels
        const wheelGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 16);
        const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });

        const wheelPositions = [
            { x: -0.5, z: 0.6 },
            { x: 0.5, z: 0.6 },
            { x: -0.5, z: -0.6 },
            { x: 0.5, z: -0.6 },
        ];

        wheelPositions.forEach((pos) => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, 0.2, pos.z);
            car.add(wheel);
        });

        return car;
    }

    // Create obstacle
    function createObstacle(lane: number): THREE.Mesh {
        const isCarObstacle = Math.random() > 0.5;
        let mesh: THREE.Mesh;

        if (isCarObstacle) {
            // Static car obstacle
            const geometry = new THREE.BoxGeometry(1.2, 0.8, 2);
            const material = new THREE.MeshStandardMaterial({
                color: COLORS.OBSTACLE_CAR,
            });
            mesh = new THREE.Mesh(geometry, material);
            mesh.position.y = 0.4;
        } else {
            // Cone obstacle
            const geometry = new THREE.ConeGeometry(0.4, 1, 8);
            const material = new THREE.MeshStandardMaterial({
                color: COLORS.OBSTACLE_CONE,
            });
            mesh = new THREE.Mesh(geometry, material);
            mesh.position.y = 0.5;
        }

        mesh.position.x = GAME_CONFIG.LANE_POSITIONS[lane];
        mesh.position.z = GAME_CONFIG.SPAWN_DISTANCE;

        return mesh;
    }

    // Create coin
    function createCoin(lane: number): THREE.Mesh {
        const geometry = new THREE.TorusGeometry(
            GAME_CONFIG.COIN_SIZE,
            GAME_CONFIG.COIN_SIZE * 0.3,
            8,
            16
        );
        const material = new THREE.MeshStandardMaterial({
            color: COLORS.COIN,
            metalness: 0.8,
            roughness: 0.2,
        });
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.x = GAME_CONFIG.LANE_POSITIONS[lane];
        mesh.position.y = 1;
        mesh.position.z = GAME_CONFIG.SPAWN_DISTANCE;

        return mesh;
    }

    // Handle collision
    const handleCollision = useCallback(
        (type: "obstacle" | "coin") => {
            const settings = getSettings();

            if (type === "obstacle") {
                setIsShaking(true);
                setTimeout(() => setIsShaking(false), GAME_CONFIG.CRASH_SHAKE_DURATION);
                if (settings.sfxOn) {
                    playCrashSound();
                }
                onCrash(internalScore, internalDistance);
            } else {
                if (settings.sfxOn) {
                    playCoinSound();
                }
                setInternalScore((prev) => prev + GAME_CONFIG.COIN_SCORE);
                setScore((prev: number) => prev + GAME_CONFIG.COIN_SCORE);
            }
        },
        [internalScore, internalDistance, onCrash, setScore]
    );

    // Game loop
    useEffect(() => {
        if (gameState !== "playing" || countdown !== null) return;

        const scene = sceneRef.current;
        const camera = cameraRef.current;
        const renderer = rendererRef.current;
        const car = carRef.current;

        if (!scene || !camera || !renderer || !car) return;

        let localScore = internalScore;
        let localDistance = internalDistance;

        const animate = (time: number) => {
            if (gameState !== "playing") return;

            const delta = lastTimeRef.current ? (time - lastTimeRef.current) / 1000 : 0;
            lastTimeRef.current = time;

            // Move road dividers (visual scrolling effect)
            const dividerSpacing = 5;
            const totalLength = 15 * dividerSpacing; // numDividers * spacing

            dividersRef.current.forEach((divider) => {
                divider.position.z -= delta * GAME_CONFIG.GAME_SPEED;

                // Reset divider position when it goes behind the player
                if (divider.position.z < -10) {
                    divider.position.z += totalLength;
                }
            });

            // Spawn obstacles
            if (time - lastSpawnRef.current.obstacle > GAME_CONFIG.OBSTACLE_SPAWN_INTERVAL) {
                const lane = Math.floor(Math.random() * 3);
                const obstacle = createObstacle(lane);
                scene.add(obstacle);
                objectsRef.current.push({ mesh: obstacle, lane, type: "obstacle" });
                lastSpawnRef.current.obstacle = time;
            }

            // Spawn coins
            if (time - lastSpawnRef.current.coin > GAME_CONFIG.COIN_SPAWN_INTERVAL) {
                const lane = Math.floor(Math.random() * 3);
                const coin = createCoin(lane);
                scene.add(coin);
                objectsRef.current.push({ mesh: coin, lane, type: "coin" });
                lastSpawnRef.current.coin = time;
            }

            // Update distance
            if (time - lastDistanceRef.current > GAME_CONFIG.DISTANCE_INCREMENT_INTERVAL) {
                localDistance += 1;
                setInternalDistance(localDistance);
                setDistance(localDistance);
                lastDistanceRef.current = time;
            }

            // Move objects toward player and check collisions
            const objectsToRemove: number[] = [];
            objectsRef.current.forEach((obj, index) => {
                obj.mesh.position.z -= delta * GAME_CONFIG.GAME_SPEED;

                // Rotate coins
                if (obj.type === "coin") {
                    obj.mesh.rotation.x += delta * 2;
                    obj.mesh.rotation.y += delta * 3;
                }

                // Check collision with car
                const carBox = new THREE.Box3().setFromObject(car);
                const objBox = new THREE.Box3().setFromObject(obj.mesh);

                if (carBox.intersectsBox(objBox)) {
                    if (obj.type === "obstacle") {
                        handleCollision("obstacle");
                        return;
                    } else {
                        localScore += GAME_CONFIG.COIN_SCORE;
                        setInternalScore(localScore);
                        setScore(localScore);
                        objectsToRemove.push(index);
                    }
                }

                // Remove objects that passed the player
                if (obj.mesh.position.z < GAME_CONFIG.DESPAWN_DISTANCE) {
                    objectsToRemove.push(index);
                }
            });

            // Remove collected/passed objects
            objectsToRemove
                .sort((a, b) => b - a)
                .forEach((index) => {
                    const obj = objectsRef.current[index];
                    if (obj) {
                        scene.remove(obj.mesh);
                        obj.mesh.geometry.dispose();
                        (obj.mesh.material as THREE.Material).dispose();
                        objectsRef.current.splice(index, 1);
                    }
                });

            // Apply shake effect
            if (isShaking) {
                car.position.x =
                    GAME_CONFIG.LANE_POSITIONS[currentLane] +
                    (Math.random() - 0.5) * 0.2;
            } else {
                // Smooth lane transition
                const targetX = GAME_CONFIG.LANE_POSITIONS[currentLane];
                car.position.x += (targetX - car.position.x) * 0.2;
            }

            renderer.render(scene, camera);
            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [
        gameState,
        countdown,
        currentLane,
        isShaking,
        handleCollision,
        setScore,
        setDistance,
        internalScore,
        internalDistance,
    ]);

    // Render static scene when paused/crashed
    useEffect(() => {
        if (gameState === "paused" || gameState === "crashed") {
            const scene = sceneRef.current;
            const camera = cameraRef.current;
            const renderer = rendererRef.current;
            if (scene && camera && renderer) {
                renderer.render(scene, camera);
            }
        }
    }, [gameState]);

    // Countdown effect
    useEffect(() => {
        if (gameState !== "playing") return;

        if (countdown === null) return;

        if (countdown > 0) {
            // Play countdown beep
            const settings = getSettings();
            if (settings.sfxOn) {
                resumeAudioContext();
                playCountdownSound(countdown === 1);
            }

            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else {
            // Play "GO" sound
            const settings = getSettings();
            if (settings.sfxOn) {
                playCountdownSound(true);
            }

            setCountdown(null);
            lastTimeRef.current = 0;
            lastSpawnRef.current = { obstacle: 0, coin: 0 };
            lastDistanceRef.current = 0;
        }
    }, [gameState, countdown]);

    // Reset on retry
    useEffect(() => {
        if (gameState === "playing" && countdown === 3) {
            // Clear existing objects
            const scene = sceneRef.current;
            if (scene) {
                objectsRef.current.forEach((obj) => {
                    scene.remove(obj.mesh);
                    obj.mesh.geometry.dispose();
                    (obj.mesh.material as THREE.Material).dispose();
                });
                objectsRef.current = [];
            }
            setCurrentLane(1);
            setInternalScore(0);
            setInternalDistance(0);
            setIsShaking(false);

            // Reset car position
            if (carRef.current) {
                carRef.current.position.x = GAME_CONFIG.LANE_POSITIONS[1];
            }
        }
    }, [gameState]);

    // Input handling
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (gameState === "crashed") return;

            if (e.key === "ArrowLeft") {
                const settings = getSettings();
                if (settings.sfxOn) playLaneChangeSound();
                setCurrentLane((prev) => Math.min(2, prev + 1));
            } else if (e.key === "ArrowRight") {
                const settings = getSettings();
                if (settings.sfxOn) playLaneChangeSound();
                setCurrentLane((prev) => Math.max(0, prev - 1));
            } else if (e.key === " ") {
                e.preventDefault();
                if (gameState === "playing" && countdown === null) {
                    onPause();
                } else if (gameState === "paused") {
                    onResume();
                }
            }
        };

        // Touch handling for mobile
        let touchStartX = 0;
        let touchCount = 0;

        const handleTouchStart = (e: TouchEvent) => {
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
        };

        const handleTouchEnd = (e: TouchEvent) => {
            if (touchCount === 1 && gameState === "playing" && countdown === null) {
                const touchEndX = e.changedTouches[0].clientX;
                const diff = touchEndX - touchStartX;

                if (Math.abs(diff) > 50) {
                    const settings = getSettings();
                    if (settings.sfxOn) playLaneChangeSound();

                    if (diff < 0) {
                        // Swipe left -> move car to the right on screen
                        setCurrentLane((prev) => Math.min(2, prev + 1));
                    } else {
                        // Swipe right -> move car to the left on screen
                        setCurrentLane((prev) => Math.max(0, prev - 1));
                    }
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("touchstart", handleTouchStart);
        window.addEventListener("touchend", handleTouchEnd);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchend", handleTouchEnd);
        };
    }, [gameState, countdown, onPause, onResume]);

    return (
        <div className="canvas-container">
            <div ref={containerRef} className="w-full h-full" />

            {/* HUD */}
            {gameState !== "crashed" && countdown === null && (
                <GameHUD score={internalScore} distance={internalDistance} />
            )}

            {/* Countdown */}
            {countdown !== null && countdown > 0 && (
                <div className="overlay">
                    <span className="countdown">{countdown}</span>
                </div>
            )}

            {/* Pause Overlay */}
            {gameState === "paused" && <PauseOverlay onResume={onResume} />}

            {/* Crash Overlay */}
            {gameState === "crashed" && (
                <CrashOverlay
                    score={internalScore}
                    distance={internalDistance}
                    onRetry={onRetry}
                />
            )}
        </div>
    );
}
