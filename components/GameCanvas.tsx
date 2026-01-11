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
    mesh: THREE.Object3D; // Changed from THREE.Mesh to support Group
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

    // Refs for scrolling environment objects
    const environmentDecorationsRef = useRef<THREE.Group[]>([]);
    const roadSceneElementsRef = useRef<THREE.Group[]>([]);
    const cloudsRef = useRef<THREE.Group[]>([]);

    const [currentLane, setCurrentLane] = useState(1); // 0=left, 1=center, 2=right
    const [countdown, setCountdown] = useState<number | null>(3);
    const [isShaking, setIsShaking] = useState(false);
    const [isCameraShaking, setIsCameraShaking] = useState(false);
    const [internalScore, setInternalScore] = useState(0);
    const [internalDistance, setInternalDistance] = useState(0);
    const cameraShakeStartTime = useRef<number>(0);

    // Initialize ThreeJS scene
    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;
        const width = container.clientWidth;
        const height = container.clientHeight;

        // Scene - Cyberpunk dark theme
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(COLORS.SKY_TOP);
        scene.fog = new THREE.FogExp2(COLORS.SKY_TOP, 0.015); // Exponential fog for depth
        sceneRef.current = scene;

        // Camera
        const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 150);
        camera.position.set(0, 8, -8);
        camera.lookAt(0, 0, 10);
        cameraRef.current = camera;

        // Renderer with cyberpunk post-processing ready
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Cyberpunk lighting - dark with neon accents
        const ambientLight = new THREE.AmbientLight(0x1a1a2e, 0.3);
        scene.add(ambientLight);

        // Purple/magenta accent light from above
        const topLight = new THREE.DirectionalLight(COLORS.NEON_PURPLE, 0.5);
        topLight.position.set(0, 20, 10);
        scene.add(topLight);

        // Cyan accent light from below/front
        const frontLight = new THREE.DirectionalLight(COLORS.NEON_CYAN, 0.4);
        frontLight.position.set(0, 5, -10);
        scene.add(frontLight);

        // Hemisphere light for ambient neon glow
        const hemisphereLight = new THREE.HemisphereLight(
            COLORS.NEON_PURPLE,  // Sky - purple
            COLORS.NEON_CYAN,    // Ground - cyan
            0.3
        );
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
        car.position.set(GAME_CONFIG.LANE_POSITIONS[1], 0.3, 0);
        scene.add(car);
        carRef.current = car;

        // Add environment decorations
        addEnvironmentDecorations(scene);

        // Add road scene elements
        addRoadSceneElements(scene);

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

    // Helper function to dispose of Object3D (Mesh or Group)
    function disposeObject3D(obj: THREE.Object3D) {
        if (obj instanceof THREE.Mesh) {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
                if (Array.isArray(obj.material)) {
                    obj.material.forEach(mat => mat.dispose());
                } else {
                    obj.material.dispose();
                }
            }
        }
        // Recursively dispose children
        obj.children.forEach(child => disposeObject3D(child));
    }

    // Create bright cyberpunk sky with vibrant gradient
    function createCyberpunkSky(scene: THREE.Scene) {
        // Create sky gradient backdrop
        const skyGeometry = new THREE.PlaneGeometry(300, 150);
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
            for (let i = 0; i < 150; i++) {
                const x = Math.random() * 512;
                const y = Math.random() * 250;
                const size = Math.random() * 2 + 0.5;
                const colors = ['#ffffff', '#00ffff', '#ff1493', '#ffff00'];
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

        const skyTexture = new THREE.CanvasTexture(skyCanvas);
        const skyMaterial = new THREE.MeshBasicMaterial({
            map: skyTexture,
            side: THREE.DoubleSide
        });
        const skyBackdrop = new THREE.Mesh(skyGeometry, skyMaterial);
        skyBackdrop.position.set(0, 30, 80);
        scene.add(skyBackdrop);

        // Add brighter neon "clouds" (floating geometric shapes)
        const neonClouds: THREE.Group[] = [];
        for (let z = -10; z < GAME_CONFIG.ROAD_LENGTH + 30; z += 12) {
            const cloudConfigs = [
                { x: -20 + Math.random() * 8, y: 15 + Math.random() * 12, scale: 0.6 + Math.random() * 0.6 },
                { x: 15 + Math.random() * 8, y: 18 + Math.random() * 10, scale: 0.5 + Math.random() * 0.7 },
                { x: -8 + Math.random() * 16, y: 25 + Math.random() * 8, scale: 0.4 + Math.random() * 0.4 },
            ];

            cloudConfigs.forEach(config => {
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
    function createNeonCloud(): THREE.Group {
        const cloud = new THREE.Group();

        // Use brighter geometric shapes with strong neon glow
        const colors = [COLORS.NEON_PURPLE, COLORS.NEON_PINK, COLORS.NEON_CYAN, COLORS.NEON_YELLOW, COLORS.NEON_ORANGE];
        const color = colors[Math.floor(Math.random() * colors.length)];

        // Main shape - varied geometric forms
        const shapeType = Math.random();
        let geometry: THREE.BufferGeometry;

        if (shapeType < 0.33) {
            // Elongated box
            geometry = new THREE.BoxGeometry(4, 0.4, 0.4);
        } else if (shapeType < 0.66) {
            // Diamond/octahedron
            geometry = new THREE.OctahedronGeometry(1, 0);
        } else {
            // Torus ring
            geometry = new THREE.TorusGeometry(0.8, 0.15, 8, 16);
        }

        const material = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: 0.5,
        });
        const shape = new THREE.Mesh(geometry, material);
        cloud.add(shape);

        // Add glowing edge lines
        const edgeGeometry = new THREE.EdgesGeometry(geometry);
        const edgeMaterial = new THREE.LineBasicMaterial({
            color: color,
            transparent: true,
            opacity: 1.0,
        });
        const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
        cloud.add(edges);

        return cloud;
    }

    // Create cyberpunk city skyline
    function createCyberpunkSkyline(scene: THREE.Scene) {
        const buildings: THREE.Group[] = [];
        const sides = [-25, 25]; // Left and right sides

        for (let z = -10; z < GAME_CONFIG.ROAD_LENGTH + 40; z += 4) {
            sides.forEach((sideX, sideIndex) => {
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
    function createCyberpunkBuilding(): THREE.Group {
        const building = new THREE.Group();

        // Random building dimensions
        const width = 2 + Math.random() * 4;
        const depth = 2 + Math.random() * 3;
        const height = 8 + Math.random() * 25;

        // Main building body
        const bodyGeometry = new THREE.BoxGeometry(width, height, depth);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.BUILDING_DARK,
            metalness: 0.8,
            roughness: 0.2,
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = height / 2;
        building.add(body);

        // Add glowing windows
        const windowColors = [COLORS.NEON_CYAN, COLORS.NEON_PINK, COLORS.NEON_PURPLE, COLORS.NEON_YELLOW];
        const windowRows = Math.floor(height / 2);
        const windowCols = Math.floor(width / 0.8);

        for (let row = 1; row < windowRows; row++) {
            for (let col = 0; col < windowCols; col++) {
                if (Math.random() > 0.4) { // 60% chance of lit window
                    const windowGeometry = new THREE.PlaneGeometry(0.3, 0.5);
                    const windowColor = windowColors[Math.floor(Math.random() * windowColors.length)];
                    const windowMaterial = new THREE.MeshBasicMaterial({
                        color: windowColor,
                        transparent: true,
                        opacity: 0.6 + Math.random() * 0.4,
                    });
                    const windowMesh = new THREE.Mesh(windowGeometry, windowMaterial);
                    windowMesh.position.set(
                        -width / 2 + 0.5 + col * 0.8,
                        row * 2,
                        depth / 2 + 0.01
                    );
                    building.add(windowMesh);
                }
            }
        }

        // Add neon accent lines on building edges
        const accentPositions = [
            { x: -width / 2, z: depth / 2 },
            { x: width / 2, z: depth / 2 },
        ];

        accentPositions.forEach(pos => {
            const lineGeometry = new THREE.BoxGeometry(0.05, height, 0.05);
            const lineMaterial = new THREE.MeshBasicMaterial({
                color: Math.random() > 0.5 ? COLORS.NEON_CYAN : COLORS.NEON_PINK,
                transparent: true,
                opacity: 0.8,
            });
            const line = new THREE.Mesh(lineGeometry, lineMaterial);
            line.position.set(pos.x, height / 2, pos.z);
            building.add(line);
        });

        // Rooftop antenna or structure
        if (Math.random() > 0.5) {
            const antennaGeometry = new THREE.CylinderGeometry(0.05, 0.05, 3, 6);
            const antennaMaterial = new THREE.MeshBasicMaterial({
                color: COLORS.NEON_PINK,
            });
            const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
            antenna.position.y = height + 1.5;
            building.add(antenna);

            // Blinking light on top
            const lightGeometry = new THREE.SphereGeometry(0.15, 8, 8);
            const lightMaterial = new THREE.MeshBasicMaterial({
                color: COLORS.NEON_PINK,
            });
            const light = new THREE.Mesh(lightGeometry, lightMaterial);
            light.position.y = height + 3;
            building.add(light);
        }

        return building;
    }

    // Create bright neon road with lanes
    function createRoad(): THREE.Group {
        const road = new THREE.Group();
        const dividers: THREE.Mesh[] = [];

        // Ground (sides of the road) - dark purple
        const grassGeometry = new THREE.PlaneGeometry(60, GAME_CONFIG.ROAD_LENGTH + 20);
        const grassMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.GROUND,
            emissive: 0x1a0a2e,
            emissiveIntensity: 0.2,
        });
        const grassMesh = new THREE.Mesh(grassGeometry, grassMaterial);
        grassMesh.rotation.x = -Math.PI / 2;
        grassMesh.position.set(0, -0.01, GAME_CONFIG.ROAD_LENGTH / 2);
        road.add(grassMesh);

        // Road surface - dark purple with subtle glow
        const roadGeometry = new THREE.PlaneGeometry(
            GAME_CONFIG.ROAD_WIDTH,
            GAME_CONFIG.ROAD_LENGTH
        );
        const roadMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.ROAD,
            emissive: 0x1a1a3e,
            emissiveIntensity: 0.3,
            side: THREE.DoubleSide,
        });
        const roadMesh = new THREE.Mesh(roadGeometry, roadMaterial);
        roadMesh.rotation.x = -Math.PI / 2;
        roadMesh.position.set(0, 0, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(roadMesh);

        // Neon edge lines (bright pink/magenta) - thicker with glow
        const edgeLineGeometry = new THREE.PlaneGeometry(0.3, GAME_CONFIG.ROAD_LENGTH);
        const edgeLineMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_PINK,
        });

        // Left edge line
        const leftEdge = new THREE.Mesh(edgeLineGeometry, edgeLineMaterial);
        leftEdge.rotation.x = -Math.PI / 2;
        leftEdge.position.set(-GAME_CONFIG.ROAD_WIDTH / 2 + 0.15, 0.02, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(leftEdge);

        // Left edge glow
        const glowGeometry = new THREE.PlaneGeometry(0.8, GAME_CONFIG.ROAD_LENGTH);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_PINK,
            transparent: true,
            opacity: 0.2,
        });
        const leftGlow = new THREE.Mesh(glowGeometry, glowMaterial);
        leftGlow.rotation.x = -Math.PI / 2;
        leftGlow.position.set(-GAME_CONFIG.ROAD_WIDTH / 2 + 0.15, 0.01, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(leftGlow);

        // Right edge line
        const rightEdge = new THREE.Mesh(edgeLineGeometry, edgeLineMaterial);
        rightEdge.rotation.x = -Math.PI / 2;
        rightEdge.position.set(GAME_CONFIG.ROAD_WIDTH / 2 - 0.15, 0.02, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(rightEdge);

        // Right edge glow
        const rightGlow = new THREE.Mesh(glowGeometry, glowMaterial);
        rightGlow.rotation.x = -Math.PI / 2;
        rightGlow.position.set(GAME_CONFIG.ROAD_WIDTH / 2 - 0.15, 0.01, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(rightGlow);

        // Lane dividers (bright cyan neon)
        const dividerGeometry = new THREE.PlaneGeometry(0.2, 3);
        const dividerMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
        });

        // Create multiple divider segments that will be animated
        const dividerSpacing = 5;
        const numDividers = 15;

        for (let i = 0; i < numDividers; i++) {
            const z = -5 + i * dividerSpacing;

            // Left divider
            const leftDivider = new THREE.Mesh(dividerGeometry, dividerMaterial);
            leftDivider.rotation.x = -Math.PI / 2;
            leftDivider.position.set(-GAME_CONFIG.LANE_WIDTH / 2.5, 0.02, z);
            road.add(leftDivider);
            dividers.push(leftDivider);

            // Right divider
            const rightDivider = new THREE.Mesh(dividerGeometry, dividerMaterial);
            rightDivider.rotation.x = -Math.PI / 2;
            rightDivider.position.set(GAME_CONFIG.LANE_WIDTH / 2.5, 0.02, z);
            road.add(rightDivider);
            dividers.push(rightDivider);
        }

        // Add center line glow strips
        const centerGlowGeometry = new THREE.PlaneGeometry(0.5, GAME_CONFIG.ROAD_LENGTH);
        const centerGlowMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
            transparent: true,
            opacity: 0.15,
        });

        const leftCenterGlow = new THREE.Mesh(centerGlowGeometry, centerGlowMaterial);
        leftCenterGlow.rotation.x = -Math.PI / 2;
        leftCenterGlow.position.set(-GAME_CONFIG.LANE_WIDTH / 2.5, 0.01, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(leftCenterGlow);

        const rightCenterGlow = new THREE.Mesh(centerGlowGeometry, centerGlowMaterial);
        rightCenterGlow.rotation.x = -Math.PI / 2;
        rightCenterGlow.position.set(GAME_CONFIG.LANE_WIDTH / 2.5, 0.01, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(rightCenterGlow);

        dividersRef.current = dividers;
        return road;
    }

    // Create a neon holographic tree decoration
    function createTree(): THREE.Group {
        const tree = new THREE.Group();

        // Neon tree trunk
        const trunkGeometry = new THREE.CylinderGeometry(0.1, 0.15, 2, 6);
        const trunkMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_PURPLE,
            transparent: true,
            opacity: 0.8,
        });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.y = 1;
        tree.add(trunk);

        // Wireframe trunk for holographic effect
        const trunkWireGeometry = new THREE.CylinderGeometry(0.11, 0.16, 2, 6);
        const trunkWireMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_PINK,
            wireframe: true,
        });
        const trunkWire = new THREE.Mesh(trunkWireGeometry, trunkWireMaterial);
        trunkWire.position.y = 1;
        tree.add(trunkWire);

        // Neon foliage - geometric shapes
        const foliageColors = [COLORS.NEON_GREEN, COLORS.NEON_CYAN, COLORS.NEON_YELLOW];
        const foliageColor = foliageColors[Math.floor(Math.random() * foliageColors.length)];

        // Diamond-shaped foliage
        const foliageGeometry = new THREE.OctahedronGeometry(0.7, 0);
        const foliageMaterial = new THREE.MeshBasicMaterial({
            color: foliageColor,
            transparent: true,
            opacity: 0.6,
        });
        const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
        foliage.position.y = 2.5;
        foliage.scale.set(1, 1.5, 1);
        tree.add(foliage);

        // Foliage wireframe
        const foliageWireMaterial = new THREE.MeshBasicMaterial({
            color: foliageColor,
            wireframe: true,
        });
        const foliageWire = new THREE.Mesh(foliageGeometry, foliageWireMaterial);
        foliageWire.position.y = 2.5;
        foliageWire.scale.set(1.05, 1.55, 1.05);
        tree.add(foliageWire);

        // Point light for glow
        const treeLight = new THREE.PointLight(foliageColor, 0.5, 3);
        treeLight.position.y = 2.5;
        tree.add(treeLight);

        return tree;
    }

    // Create a neon street lamp
    function createStreetLamp(): THREE.Group {
        const lamp = new THREE.Group();

        // Neon pole
        const poleGeometry = new THREE.CylinderGeometry(0.05, 0.05, 3, 8);
        const poleMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_PURPLE,
        });
        const pole = new THREE.Mesh(poleGeometry, poleMaterial);
        pole.position.y = 1.5;
        lamp.add(pole);

        // Lamp head - glowing ring
        const lampRingGeometry = new THREE.TorusGeometry(0.25, 0.05, 8, 16);
        const lampRingMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
        });
        const lampRing = new THREE.Mesh(lampRingGeometry, lampRingMaterial);
        lampRing.rotation.x = Math.PI / 2;
        lampRing.position.y = 3;
        lamp.add(lampRing);

        // Inner light sphere
        const lightGeometry = new THREE.SphereGeometry(0.15, 8, 8);
        const lightMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_YELLOW,
        });
        const light = new THREE.Mesh(lightGeometry, lightMaterial);
        light.position.y = 3;
        lamp.add(light);

        // Point light
        const pointLight = new THREE.PointLight(COLORS.NEON_CYAN, 1, 5);
        pointLight.position.y = 3;
        lamp.add(pointLight);

        // Neon strips on pole
        for (let i = 0; i < 3; i++) {
            const stripGeometry = new THREE.BoxGeometry(0.02, 0.3, 0.02);
            const stripMaterial = new THREE.MeshBasicMaterial({
                color: COLORS.NEON_PINK,
            });
            const strip = new THREE.Mesh(stripGeometry, stripMaterial);
            strip.position.y = 0.5 + i * 0.8;
            lamp.add(strip);
        }

        return lamp;
    }

    // Create neon roadside barrier
    function createFence(): THREE.Group {
        const fence = new THREE.Group();

        // Neon posts
        const postGeometry = new THREE.BoxGeometry(0.08, 1, 0.08);
        const postMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_PINK,
        });

        const post1 = new THREE.Mesh(postGeometry, postMaterial);
        post1.position.set(-0.4, 0.5, 0);
        fence.add(post1);

        const post2 = new THREE.Mesh(postGeometry, postMaterial);
        post2.position.set(0.4, 0.5, 0);
        fence.add(post2);

        // Neon horizontal rails
        const railGeometry = new THREE.BoxGeometry(0.9, 0.04, 0.04);
        const railMaterial1 = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
        });
        const railMaterial2 = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_YELLOW,
        });

        const rail1 = new THREE.Mesh(railGeometry, railMaterial1);
        rail1.position.y = 0.35;
        fence.add(rail1);

        const rail2 = new THREE.Mesh(railGeometry, railMaterial2);
        rail2.position.y = 0.7;
        fence.add(rail2);

        // Point light for glow
        const fenceLight = new THREE.PointLight(COLORS.NEON_CYAN, 0.3, 2);
        fenceLight.position.y = 0.5;
        fence.add(fenceLight);

        return fence;
    }

    // Add environment decorations to the scene
    function addEnvironmentDecorations(scene: THREE.Scene) {
        const decorationSpacing = 3; // Medium density: every 3 meters
        const decorationTypes = ['tree', 'lamp', 'fence', 'tree']; // Pattern
        const roadSides = [-6, 6]; // Left and right sides of the road
        const decorations: THREE.Group[] = [];

        for (let z = -10; z < GAME_CONFIG.ROAD_LENGTH; z += decorationSpacing) {
            roadSides.forEach((sideX, sideIndex) => {
                const typeIndex = Math.floor((z / decorationSpacing + sideIndex) % decorationTypes.length);
                const type = decorationTypes[typeIndex];

                let decoration: THREE.Group | null = null;
                switch (type) {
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
    function createTrafficLight(): THREE.Group {
        const trafficLight = new THREE.Group();

        // Pole
        const poleGeometry = new THREE.CylinderGeometry(0.1, 0.1, 2, 8);
        const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
        const pole = new THREE.Mesh(poleGeometry, poleMaterial);
        pole.position.y = 1;
        trafficLight.add(pole);

        // Light box
        const boxGeometry = new THREE.BoxGeometry(0.4, 1, 0.3);
        const boxMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });
        const box = new THREE.Mesh(boxGeometry, boxMaterial);
        box.position.y = 2.5;
        trafficLight.add(box);

        // Traffic lights (red, yellow, green)
        const lightGeometry = new THREE.CircleGeometry(0.12, 16);
        const lightPositions = [
            { y: 2.8, color: 0xff0000 },  // Red
            { y: 2.5, color: 0xffff00 },  // Yellow
            { y: 2.2, color: 0x00ff00 },  // Green (lit)
        ];

        lightPositions.forEach(({ y, color }, index) => {
            const lightMaterial = new THREE.MeshBasicMaterial({
                color: color,
                transparent: true,
                opacity: index === 2 ? 1.0 : 0.3, // Only green light is lit
            });
            const light = new THREE.Mesh(lightGeometry, lightMaterial);
            light.position.set(0, y, 0.16);
            trafficLight.add(light);
        });

        return trafficLight;
    }

    // Create road sign
    function createRoadSign(signType: 'speed' | 'warning'): THREE.Group {
        const sign = new THREE.Group();

        // Pole
        const poleGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8);
        const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x777777 });
        const pole = new THREE.Mesh(poleGeometry, poleMaterial);
        pole.position.y = 0.75;
        sign.add(pole);

        // Sign board
        const boardGeometry = signType === 'speed'
            ? new THREE.CircleGeometry(0.3, 32)
            : new THREE.BoxGeometry(0.5, 0.5, 0.05);

        const boardMaterial = new THREE.MeshStandardMaterial({
            color: signType === 'speed' ? 0xffffff : 0xffcc00,
        });
        const board = new THREE.Mesh(boardGeometry, boardMaterial);
        board.position.y = 1.5;
        sign.add(board);

        // Red circle border for speed sign
        if (signType === 'speed') {
            const borderGeometry = new THREE.RingGeometry(0.28, 0.32, 32);
            const borderMaterial = new THREE.MeshBasicMaterial({
                color: 0xff0000,
                side: THREE.DoubleSide,
            });
            const border = new THREE.Mesh(borderGeometry, borderMaterial);
            border.position.set(0, 1.5, 0.01);
            sign.add(border);
        }

        return sign;
    }

    // Add road scene elements
    function addRoadSceneElements(scene: THREE.Scene) {
        const elements: THREE.Group[] = [];

        // Add traffic lights at specific positions
        const trafficLightPositions = [
            { x: -5, z: 15 },
            { x: 5, z: 15 },
            { x: -5, z: 35 },
            { x: 5, z: 35 },
            { x: -5, z: 55 },
            { x: 5, z: 55 },
        ];

        trafficLightPositions.forEach(({ x, z }) => {
            const trafficLight = createTrafficLight();
            trafficLight.position.set(x, 0, z);
            scene.add(trafficLight);
            elements.push(trafficLight);
        });

        // Add crosswalks as groups that can be moved
        const crosswalkPositions = [10, 30, 50];
        crosswalkPositions.forEach(z => {
            const crosswalk = createCrosswalkGroup(z);
            scene.add(crosswalk);
            elements.push(crosswalk);
        });

        // Add road signs
        const signPositions = [
            { x: -5.5, z: 5, type: 'speed' as const },
            { x: 5.5, z: 20, type: 'warning' as const },
            { x: -5.5, z: 40, type: 'speed' as const },
            { x: 5.5, z: 60, type: 'warning' as const },
        ];

        signPositions.forEach(({ x, z, type }) => {
            const sign = createRoadSign(type);
            sign.position.set(x, 0, z);
            scene.add(sign);
            elements.push(sign);
        });

        roadSceneElementsRef.current = elements;
    }

    // Create crosswalk as a movable group
    function createCrosswalkGroup(baseZ: number): THREE.Group {
        const crosswalk = new THREE.Group();
        const stripeWidth = 0.8;
        const stripeLength = GAME_CONFIG.ROAD_WIDTH;
        const numStripes = 8;
        const spacing = 0.4;

        for (let i = 0; i < numStripes; i++) {
            const stripeGeometry = new THREE.PlaneGeometry(stripeLength, stripeWidth);
            const stripeMaterial = new THREE.MeshBasicMaterial({
                color: 0xffffff,
                side: THREE.DoubleSide,
            });
            const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
            stripe.rotation.x = -Math.PI / 2;
            stripe.position.set(0, 0.03, i * (stripeWidth + spacing));
            crosswalk.add(stripe);
        }

        crosswalk.position.z = baseZ;
        return crosswalk;
    }

    // Create player car - Bright Cyberpunk style with vibrant neon
    function createCar(): THREE.Group {
        const car = new THREE.Group();

        // Car body - vibrant neon blue with glow
        const bodyGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width,
            GAME_CONFIG.CAR_SIZE.height,
            GAME_CONFIG.CAR_SIZE.depth
        );
        const bodyMaterial = new THREE.MeshBasicMaterial({
            color: 0x1a1a4e, // Dark blue-purple base
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = GAME_CONFIG.CAR_SIZE.height / 2;
        car.add(body);

        // Wireframe overlay for tech look
        const bodyWireGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width + 0.02,
            GAME_CONFIG.CAR_SIZE.height + 0.02,
            GAME_CONFIG.CAR_SIZE.depth + 0.02
        );
        const bodyWireMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
            wireframe: true,
        });
        const bodyWire = new THREE.Mesh(bodyWireGeometry, bodyWireMaterial);
        bodyWire.position.y = GAME_CONFIG.CAR_SIZE.height / 2;
        car.add(bodyWire);

        // Bright neon body edge lines
        const edgePositions = [
            { x: -GAME_CONFIG.CAR_SIZE.width / 2, y: GAME_CONFIG.CAR_SIZE.height / 2, z: 0 },
            { x: GAME_CONFIG.CAR_SIZE.width / 2, y: GAME_CONFIG.CAR_SIZE.height / 2, z: 0 },
            { x: 0, y: GAME_CONFIG.CAR_SIZE.height, z: 0 },
        ];
        edgePositions.forEach((pos, i) => {
            const edgeGeometry = new THREE.BoxGeometry(0.05, 0.05, GAME_CONFIG.CAR_SIZE.depth);
            const edgeMaterial = new THREE.MeshBasicMaterial({
                color: i === 2 ? COLORS.NEON_YELLOW : COLORS.NEON_CYAN
            });
            const edge = new THREE.Mesh(edgeGeometry, edgeMaterial);
            edge.position.set(pos.x, pos.y, pos.z);
            car.add(edge);
        });

        // Car roof
        const roofGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width * 0.7,
            GAME_CONFIG.CAR_SIZE.height * 0.6,
            GAME_CONFIG.CAR_SIZE.depth * 0.5
        );
        const roofMaterial = new THREE.MeshBasicMaterial({
            color: 0x2a2a6e,
        });
        const roof = new THREE.Mesh(roofGeometry, roofMaterial);
        roof.position.y = GAME_CONFIG.CAR_SIZE.height + 0.15;
        roof.position.z = -0.2;
        car.add(roof);

        // Windshield - bright cyan tinted
        const windshieldGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width * 0.68,
            GAME_CONFIG.CAR_SIZE.height * 0.5,
            0.05
        );
        const glassMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
            transparent: true,
            opacity: 0.5,
        });
        const windshield = new THREE.Mesh(windshieldGeometry, glassMaterial);
        windshield.position.y = GAME_CONFIG.CAR_SIZE.height + 0.1;
        windshield.position.z = 0.3;
        car.add(windshield);

        // Rear window
        const rearWindow = new THREE.Mesh(windshieldGeometry, glassMaterial);
        rearWindow.position.y = GAME_CONFIG.CAR_SIZE.height + 0.1;
        rearWindow.position.z = -0.7;
        car.add(rearWindow);

        // Headlights - bright yellow neon
        const headlightGeometry = new THREE.BoxGeometry(0.25, 0.12, 0.1);
        const headlightMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_YELLOW });

        const leftHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
        leftHeadlight.position.set(-0.4, 0.35, 1.05);
        car.add(leftHeadlight);

        const rightHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
        rightHeadlight.position.set(0.4, 0.35, 1.05);
        car.add(rightHeadlight);

        // Headlight glow - brighter
        const headlightGlow = new THREE.PointLight(COLORS.NEON_YELLOW, 1, 5);
        headlightGlow.position.set(0, 0.35, 1.5);
        car.add(headlightGlow);

        // Taillights - bright pink
        const taillightGeometry = new THREE.BoxGeometry(0.25, 0.12, 0.08);
        const taillightMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_PINK });

        const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
        leftTaillight.position.set(-0.4, 0.35, -1.04);
        car.add(leftTaillight);

        const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
        rightTaillight.position.set(0.4, 0.35, -1.04);
        car.add(rightTaillight);

        // Taillight glow - brighter
        const taillightGlow = new THREE.PointLight(COLORS.NEON_PINK, 0.8, 4);
        taillightGlow.position.set(0, 0.35, -1.5);
        car.add(taillightGlow);

        // Front bumper with bright neon strip
        const bumperGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width + 0.1,
            0.15,
            0.2
        );
        const bumperMaterial = new THREE.MeshBasicMaterial({
            color: 0x1a1a3e,
        });
        const frontBumper = new THREE.Mesh(bumperGeometry, bumperMaterial);
        frontBumper.position.set(0, 0.15, 1.1);
        car.add(frontBumper);

        // Front neon strip - yellow
        const frontNeonGeometry = new THREE.BoxGeometry(GAME_CONFIG.CAR_SIZE.width, 0.08, 0.08);
        const frontNeonMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_YELLOW });
        const frontNeon = new THREE.Mesh(frontNeonGeometry, frontNeonMaterial);
        frontNeon.position.set(0, 0.08, 1.15);
        car.add(frontNeon);

        // Rear bumper
        const rearBumper = new THREE.Mesh(bumperGeometry, bumperMaterial);
        rearBumper.position.set(0, 0.15, -1.1);
        car.add(rearBumper);

        // Rear neon strip - pink
        const rearNeonMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_PINK });
        const rearNeon = new THREE.Mesh(frontNeonGeometry, rearNeonMaterial);
        rearNeon.position.set(0, 0.08, -1.15);
        car.add(rearNeon);

        // Bright underglow
        const underglowGeometry = new THREE.PlaneGeometry(
            GAME_CONFIG.CAR_SIZE.width * 1.2,
            GAME_CONFIG.CAR_SIZE.depth * 1.2
        );
        const underglowMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
            transparent: true,
            opacity: 0.4,
            side: THREE.DoubleSide,
        });
        const underglow = new THREE.Mesh(underglowGeometry, underglowMaterial);
        underglow.rotation.x = -Math.PI / 2;
        underglow.position.y = 0.02;
        car.add(underglow);

        // Strong underglow light
        const underglowLight = new THREE.PointLight(COLORS.NEON_CYAN, 1.5, 4);
        underglowLight.position.set(0, 0.1, 0);
        car.add(underglowLight);

        // Wheels with bright neon rims
        const wheelGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 16);
        const wheelMaterial = new THREE.MeshBasicMaterial({
            color: 0x1a1a2e,
        });

        const rimGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.16, 8);
        const rimMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_PURPLE,
        });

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

            const rim = new THREE.Mesh(rimGeometry, rimMaterial);
            rim.rotation.z = Math.PI / 2;
            rim.position.set(pos.x, 0.2, pos.z);
            car.add(rim);
        });

        return car;
    }

    // Create obstacle - Cyberpunk style
    function createObstacle(lane: number): THREE.Group {
        const obstacle = new THREE.Group();
        const obstacleType = Math.random();

        if (obstacleType < 0.4) {
            // Cyberpunk car obstacle - dark with neon accents
            const bodyGeometry = new THREE.BoxGeometry(1.2, 0.7, 2);
            const bodyMaterial = new THREE.MeshStandardMaterial({
                color: 0x0a0a15,
                metalness: 0.8,
                roughness: 0.2,
            });
            const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
            body.position.y = 0.35;
            obstacle.add(body);

            // Car roof
            const roofGeometry = new THREE.BoxGeometry(0.9, 0.4, 1);
            const roof = new THREE.Mesh(roofGeometry, bodyMaterial);
            roof.position.y = 0.75;
            roof.position.z = -0.2;
            obstacle.add(roof);

            // Neon edge lines on body
            const neonEdgeGeometry = new THREE.BoxGeometry(0.02, 0.02, 2);
            const neonEdgeMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_PURPLE });
            [-0.6, 0.6].forEach(x => {
                const edge = new THREE.Mesh(neonEdgeGeometry, neonEdgeMaterial);
                edge.position.set(x, 0.35, 0);
                obstacle.add(edge);
            });

            // Windows (neon tinted)
            const windowGeometry = new THREE.BoxGeometry(0.88, 0.35, 0.05);
            const windowMaterial = new THREE.MeshStandardMaterial({
                color: COLORS.NEON_PURPLE,
                transparent: true,
                opacity: 0.3,
            });
            const rearWindow = new THREE.Mesh(windowGeometry, windowMaterial);
            rearWindow.position.y = 0.75;
            rearWindow.position.z = -0.72;
            obstacle.add(rearWindow);

            // Neon taillights
            const taillightGeometry = new THREE.BoxGeometry(0.15, 0.08, 0.05);
            const taillightMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_PINK });
            [-0.4, 0.4].forEach(x => {
                const taillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
                taillight.position.set(x, 0.35, -1.02);
                obstacle.add(taillight);
            });

            // Wheels with neon rims
            const wheelGeometry = new THREE.CylinderGeometry(0.18, 0.18, 0.12, 8);
            const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x0a0a0a });
            const rimGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.13, 8);
            const rimMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_PINK });

            const wheelPositions = [
                { x: -0.5, z: 0.6 },
                { x: 0.5, z: 0.6 },
                { x: -0.5, z: -0.6 },
                { x: 0.5, z: -0.6 },
            ];

            wheelPositions.forEach((pos) => {
                const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
                wheel.rotation.z = Math.PI / 2;
                wheel.position.set(pos.x, 0.18, pos.z);
                obstacle.add(wheel);

                const rim = new THREE.Mesh(rimGeometry, rimMaterial);
                rim.rotation.z = Math.PI / 2;
                rim.position.set(pos.x, 0.18, pos.z);
                obstacle.add(rim);
            });

            // Add point light for glow
            const glowLight = new THREE.PointLight(COLORS.NEON_PURPLE, 0.3, 2);
            glowLight.position.set(0, 0.5, 0);
            obstacle.add(glowLight);
        } else if (obstacleType < 0.7) {
            // Holographic traffic cone - neon magenta with glow
            const coneGeometry = new THREE.ConeGeometry(0.35, 0.9, 8);
            const coneMaterial = new THREE.MeshBasicMaterial({
                color: COLORS.NEON_PINK,
                transparent: true,
                opacity: 0.8,
            });
            const cone = new THREE.Mesh(coneGeometry, coneMaterial);
            cone.position.y = 0.45;
            obstacle.add(cone);

            // Wireframe overlay for holographic effect
            const wireframeGeometry = new THREE.ConeGeometry(0.36, 0.91, 8);
            const wireframeMaterial = new THREE.MeshBasicMaterial({
                color: COLORS.NEON_CYAN,
                wireframe: true,
            });
            const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
            wireframe.position.y = 0.45;
            obstacle.add(wireframe);

            // Neon ring stripes
            const ringGeometry = new THREE.TorusGeometry(0.25, 0.03, 8, 16);
            const ringMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_CYAN });

            [0.3, 0.6].forEach((yPos) => {
                const ring = new THREE.Mesh(ringGeometry, ringMaterial);
                ring.rotation.x = Math.PI / 2;
                ring.position.y = yPos;
                obstacle.add(ring);
            });

            // Glowing base
            const baseGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.08, 8);
            const baseMaterial = new THREE.MeshBasicMaterial({
                color: COLORS.NEON_PINK,
                transparent: true,
                opacity: 0.6,
            });
            const base = new THREE.Mesh(baseGeometry, baseMaterial);
            base.position.y = 0.04;
            obstacle.add(base);

            // Point light for glow
            const glowLight = new THREE.PointLight(COLORS.NEON_PINK, 0.5, 2);
            glowLight.position.set(0, 0.5, 0);
            obstacle.add(glowLight);
        } else {
            // Neon barrier/roadblock - holographic style
            const barrierGroup = new THREE.Group();

            // Support posts with neon glow
            const postGeometry = new THREE.BoxGeometry(0.1, 0.8, 0.1);
            const postMaterial = new THREE.MeshStandardMaterial({
                color: 0x0a0a15,
                metalness: 0.8,
                roughness: 0.2,
            });

            const leftPost = new THREE.Mesh(postGeometry, postMaterial);
            leftPost.position.set(-0.5, 0.4, 0);
            barrierGroup.add(leftPost);

            const rightPost = new THREE.Mesh(postGeometry, postMaterial);
            rightPost.position.set(0.5, 0.4, 0);
            barrierGroup.add(rightPost);

            // Neon accent on posts
            const postNeonGeometry = new THREE.BoxGeometry(0.02, 0.8, 0.02);
            const postNeonMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_CYAN });
            [-0.5, 0.5].forEach(x => {
                const neon = new THREE.Mesh(postNeonGeometry, postNeonMaterial);
                neon.position.set(x, 0.4, 0.06);
                barrierGroup.add(neon);
            });

            // Holographic bar - glowing
            const barGeometry = new THREE.BoxGeometry(1.1, 0.15, 0.15);
            const barMaterial = new THREE.MeshBasicMaterial({
                color: COLORS.NEON_ORANGE,
                transparent: true,
                opacity: 0.8,
            });
            const bar = new THREE.Mesh(barGeometry, barMaterial);
            bar.position.y = 0.5;
            barrierGroup.add(bar);

            // Alternating neon stripes
            for (let i = 0; i < 3; i++) {
                const stripeGeometry = new THREE.BoxGeometry(0.15, 0.16, 0.16);
                const stripeMaterial = new THREE.MeshBasicMaterial({
                    color: i % 2 === 0 ? COLORS.NEON_CYAN : COLORS.NEON_PINK,
                });
                const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
                stripe.position.set(-0.4 + i * 0.4, 0.5, 0);
                barrierGroup.add(stripe);
            }

            // Warning light on top
            const warningGeometry = new THREE.SphereGeometry(0.08, 8, 8);
            const warningMaterial = new THREE.MeshBasicMaterial({ color: COLORS.NEON_YELLOW });
            const warning = new THREE.Mesh(warningGeometry, warningMaterial);
            warning.position.set(0, 0.65, 0);
            barrierGroup.add(warning);

            // Point light for glow
            const glowLight = new THREE.PointLight(COLORS.NEON_ORANGE, 0.4, 2);
            glowLight.position.set(0, 0.5, 0);
            barrierGroup.add(glowLight);

            obstacle.add(barrierGroup);
        }

        obstacle.position.x = GAME_CONFIG.LANE_POSITIONS[lane];
        obstacle.position.z = GAME_CONFIG.SPAWN_DISTANCE;

        return obstacle;
    }

    // Create coin - Cyberpunk holographic style
    function createCoin(lane: number): THREE.Group {
        const coinGroup = new THREE.Group();

        // Main coin ring (Torus) - Neon yellow with glow
        const geometry = new THREE.TorusGeometry(
            GAME_CONFIG.COIN_SIZE,
            GAME_CONFIG.COIN_SIZE * 0.2,
            12,
            24
        );
        const material = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_YELLOW,
            transparent: true,
            opacity: 0.9,
        });
        const coinRing = new THREE.Mesh(geometry, material);
        coinGroup.add(coinRing);

        // Inner wireframe ring for holographic effect
        const innerRingGeometry = new THREE.TorusGeometry(
            GAME_CONFIG.COIN_SIZE * 0.7,
            GAME_CONFIG.COIN_SIZE * 0.1,
            8,
            16
        );
        const innerRingMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
            wireframe: true,
        });
        const innerRing = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
        coinGroup.add(innerRing);

        // Outer glow ring
        const glowRingGeometry = new THREE.TorusGeometry(
            GAME_CONFIG.COIN_SIZE * 1.2,
            GAME_CONFIG.COIN_SIZE * 0.05,
            8,
            24
        );
        const glowRingMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_YELLOW,
            transparent: true,
            opacity: 0.4,
        });
        const glowRing = new THREE.Mesh(glowRingGeometry, glowRingMaterial);
        coinGroup.add(glowRing);

        // Inner digital symbol (instead of star) - credit symbol
        const symbolShape = new THREE.Shape();
        // Create a simple "C" shape for credits/crypto
        const r = 0.25;
        symbolShape.moveTo(r * 0.8, r * 0.6);
        symbolShape.quadraticCurveTo(r, 0, r * 0.8, -r * 0.6);
        symbolShape.quadraticCurveTo(0, -r, -r * 0.8, -r * 0.6);
        symbolShape.quadraticCurveTo(-r, 0, -r * 0.8, r * 0.6);
        symbolShape.quadraticCurveTo(0, r, r * 0.8, r * 0.6);

        const symbolGeometry = new THREE.ShapeGeometry(symbolShape);
        const symbolMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.NEON_CYAN,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.8,
        });
        const symbol = new THREE.Mesh(symbolGeometry, symbolMaterial);
        coinGroup.add(symbol);

        // Add horizontal scan line effect
        for (let i = -2; i <= 2; i++) {
            const lineGeometry = new THREE.PlaneGeometry(0.6, 0.02);
            const lineMaterial = new THREE.MeshBasicMaterial({
                color: COLORS.NEON_YELLOW,
                transparent: true,
                opacity: 0.3,
                side: THREE.DoubleSide,
            });
            const line = new THREE.Mesh(lineGeometry, lineMaterial);
            line.position.y = i * 0.12;
            line.position.z = 0.01;
            coinGroup.add(line);
        }

        // Add point light for glow effect
        const pointLight = new THREE.PointLight(COLORS.NEON_YELLOW, 0.8, 4);
        pointLight.position.set(0, 0, 0);
        coinGroup.add(pointLight);

        coinGroup.position.x = GAME_CONFIG.LANE_POSITIONS[lane];
        coinGroup.position.y = 1;
        coinGroup.position.z = GAME_CONFIG.SPAWN_DISTANCE;

        // Store initial Y position for floating animation
        (coinGroup as any).baseY = 1;
        (coinGroup as any).floatOffset = Math.random() * Math.PI * 2;

        return coinGroup;
    }

    // Handle obstacle collision
    const handleObstacleCollision = useCallback(
        (currentTime: number) => {
            const settings = getSettings();

            setIsShaking(true);
            setIsCameraShaking(true);
            cameraShakeStartTime.current = currentTime;
            setTimeout(() => {
                setIsShaking(false);
                setIsCameraShaking(false);
            }, GAME_CONFIG.CRASH_SHAKE_DURATION);
            if (settings.sfxOn) {
                playCrashSound();
            }
            onCrash(internalScore, internalDistance);
        },
        [internalScore, internalDistance, onCrash]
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

            // Move environment decorations (trees, lamps, fences)
            const decorationTotalLength = GAME_CONFIG.ROAD_LENGTH + 10;
            environmentDecorationsRef.current.forEach((decoration) => {
                decoration.position.z -= delta * GAME_CONFIG.GAME_SPEED;

                // Reset position when it goes behind the player
                if (decoration.position.z < -15) {
                    decoration.position.z += decorationTotalLength;
                }
            });

            // Move road scene elements (traffic lights, crosswalks, signs)
            roadSceneElementsRef.current.forEach((element) => {
                element.position.z -= delta * GAME_CONFIG.GAME_SPEED;

                // Reset position when it goes behind the player
                if (element.position.z < -15) {
                    element.position.z += decorationTotalLength;
                }
            });

            // Move clouds (slower speed for parallax effect)
            const cloudSpeed = GAME_CONFIG.GAME_SPEED * 0.3; // Clouds move slower
            const cloudTotalLength = GAME_CONFIG.ROAD_LENGTH + 30;
            cloudsRef.current.forEach((cloud) => {
                cloud.position.z -= delta * cloudSpeed;

                // Reset position when it goes behind the player
                if (cloud.position.z < -20) {
                    cloud.position.z += cloudTotalLength;
                    // Randomize x position slightly for variety
                    cloud.position.x += (Math.random() - 0.5) * 5;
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

                // Animate coins with rotation and floating
                if (obj.type === "coin") {
                    obj.mesh.rotation.x += delta * 2;
                    obj.mesh.rotation.y += delta * 3;

                    // Floating animation (bobbing up and down)
                    const baseY = (obj.mesh as any).baseY || 1;
                    const floatOffset = (obj.mesh as any).floatOffset || 0;
                    obj.mesh.position.y = baseY + Math.sin(time * 0.002 + floatOffset) * 0.2;
                }

                // Check collision with car
                const carBox = new THREE.Box3().setFromObject(car);
                const objBox = new THREE.Box3().setFromObject(obj.mesh);

                if (carBox.intersectsBox(objBox)) {
                    if (obj.type === "obstacle") {
                        handleObstacleCollision(time);
                        return;
                    } else {
                        // Play coin sound
                        const settings = getSettings();
                        if (settings.sfxOn) {
                            playCoinSound();
                        }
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
                        disposeObject3D(obj.mesh);
                        objectsRef.current.splice(index, 1);
                    }
                });

            // Apply camera shake effect
            if (isCameraShaking) {
                const shakeElapsed = time - cameraShakeStartTime.current;
                if (shakeElapsed < GAME_CONFIG.CRASH_SHAKE_DURATION) {
                    // Gradually decrease shake intensity
                    const intensity = 1 - (shakeElapsed / GAME_CONFIG.CRASH_SHAKE_DURATION);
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
        isCameraShaking,
        handleObstacleCollision,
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
                    disposeObject3D(obj.mesh);
                });
                objectsRef.current = [];
            }
            setCurrentLane(1);
            setInternalScore(0);
            setInternalDistance(0);
            setIsShaking(false);
            setIsCameraShaking(false);

            // Reset car position
            if (carRef.current) {
                carRef.current.position.x = GAME_CONFIG.LANE_POSITIONS[1];
            }

            // Reset camera position
            if (cameraRef.current) {
                cameraRef.current.position.x = 0;
                cameraRef.current.position.y = 8;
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
        <div className="canvas-container scanlines">
            <div ref={containerRef} className="w-full h-full" />

            {/* HUD */}
            {gameState !== "crashed" && countdown === null && (
                <GameHUD score={internalScore} distance={internalDistance} />
            )}

            {/* Countdown */}
            {countdown !== null && countdown > 0 && (
                <div className="overlay cyberpunk-overlay">
                    <span className="cyberpunk-countdown">{countdown}</span>
                    <p className="text-[var(--neon-pink)] font-mono text-sm mt-4 tracking-wider animate-pulse">
                        // INITIALIZING //
                    </p>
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
