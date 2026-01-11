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

        // Scene
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(COLORS.SKY_TOP);
        scene.fog = new THREE.Fog(COLORS.SKY_BOTTOM, 30, 80);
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

        // Lighting - Bright daylight
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        // Sun (directional light)
        const directionalLight = new THREE.DirectionalLight(0xffffee, 1.2);
        directionalLight.position.set(10, 20, -10);
        directionalLight.castShadow = false; // Disable for performance
        scene.add(directionalLight);

        // Hemisphere light for sky ambient
        const hemisphereLight = new THREE.HemisphereLight(
            COLORS.SKY_TOP,    // Sky color
            COLORS.GRASS,      // Ground color
            0.4
        );
        scene.add(hemisphereLight);

        // Create sky gradient and clouds
        createSkyEnvironment(scene);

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

    // Create sky environment with clouds
    function createSkyEnvironment(scene: THREE.Scene) {
        // Create sky gradient backdrop (far plane)
        const skyGeometry = new THREE.PlaneGeometry(200, 100);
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

        const skyTexture = new THREE.CanvasTexture(skyCanvas);
        const skyMaterial = new THREE.MeshBasicMaterial({
            map: skyTexture,
            side: THREE.DoubleSide
        });
        const skyBackdrop = new THREE.Mesh(skyGeometry, skyMaterial);
        skyBackdrop.position.set(0, 20, 50);
        scene.add(skyBackdrop);

        // Create clouds distributed along the road length for scrolling
        const clouds: THREE.Group[] = [];
        for (let z = -10; z < GAME_CONFIG.ROAD_LENGTH + 20; z += 12) {
            // Create 2-3 clouds per row at different x positions
            const cloudConfigs = [
                { x: -15 + Math.random() * 5, y: 22 + Math.random() * 8, scale: 0.8 + Math.random() * 0.5 },
                { x: 10 + Math.random() * 8, y: 24 + Math.random() * 6, scale: 0.7 + Math.random() * 0.6 },
            ];

            cloudConfigs.forEach(config => {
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
    function createCloud(): THREE.Group {
        const cloud = new THREE.Group();
        const cloudMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.CLOUD,
            transparent: true,
            opacity: 0.9,
        });

        // Create cloud puffs (overlapping spheres)
        const puffPositions = [
            { x: 0, y: 0, z: 0, scale: 1 },
            { x: 0.8, y: 0.1, z: 0, scale: 0.8 },
            { x: -0.8, y: 0.1, z: 0, scale: 0.8 },
            { x: 0.4, y: 0.3, z: 0, scale: 0.6 },
            { x: -0.4, y: 0.3, z: 0, scale: 0.6 },
        ];

        puffPositions.forEach(pos => {
            const puffGeometry = new THREE.SphereGeometry(1.5 * pos.scale, 8, 8);
            const puff = new THREE.Mesh(puffGeometry, cloudMaterial);
            puff.position.set(pos.x, pos.y, pos.z);
            cloud.add(puff);
        });

        return cloud;
    }

    // Create road with lanes
    function createRoad(): THREE.Group {
        const road = new THREE.Group();
        const dividers: THREE.Mesh[] = [];

        // Grass ground (sides of the road)
        const grassGeometry = new THREE.PlaneGeometry(60, GAME_CONFIG.ROAD_LENGTH + 20);
        const grassMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.GRASS,
        });
        const grassMesh = new THREE.Mesh(grassGeometry, grassMaterial);
        grassMesh.rotation.x = -Math.PI / 2;
        grassMesh.position.set(0, -0.01, GAME_CONFIG.ROAD_LENGTH / 2);
        road.add(grassMesh);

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

        // Road edge lines (yellow)
        const edgeLineGeometry = new THREE.PlaneGeometry(0.2, GAME_CONFIG.ROAD_LENGTH);
        const edgeLineMaterial = new THREE.MeshBasicMaterial({
            color: COLORS.ROAD_EDGE,
        });

        // Left edge line
        const leftEdge = new THREE.Mesh(edgeLineGeometry, edgeLineMaterial);
        leftEdge.rotation.x = -Math.PI / 2;
        leftEdge.position.set(-GAME_CONFIG.ROAD_WIDTH / 2 + 0.1, 0.02, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(leftEdge);

        // Right edge line
        const rightEdge = new THREE.Mesh(edgeLineGeometry, edgeLineMaterial);
        rightEdge.rotation.x = -Math.PI / 2;
        rightEdge.position.set(GAME_CONFIG.ROAD_WIDTH / 2 - 0.1, 0.02, GAME_CONFIG.ROAD_LENGTH / 2 - 5);
        road.add(rightEdge);

        // Lane dividers (white dashed lines)
        const dividerGeometry = new THREE.PlaneGeometry(0.15, 2.5);
        const dividerMaterial = new THREE.MeshBasicMaterial({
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

    // Create a tree decoration
    function createTree(): THREE.Group {
        const tree = new THREE.Group();

        // Tree trunk
        const trunkGeometry = new THREE.CylinderGeometry(0.15, 0.2, 1.5, 8);
        const trunkMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.TREE_TRUNK,
        });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.y = 0.75;
        tree.add(trunk);

        // Tree foliage (3 sphere layers)
        const foliageGeometry = new THREE.SphereGeometry(0.6, 8, 8);
        const foliageMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.TREE_LEAVES,
        });

        const foliage1 = new THREE.Mesh(foliageGeometry, foliageMaterial);
        foliage1.position.y = 1.5;
        tree.add(foliage1);

        const foliage2 = new THREE.Mesh(foliageGeometry, foliageMaterial);
        foliage2.position.y = 1.8;
        foliage2.scale.setScalar(0.8);
        tree.add(foliage2);

        const foliage3 = new THREE.Mesh(foliageGeometry, foliageMaterial);
        foliage3.position.y = 2.1;
        foliage3.scale.setScalar(0.6);
        tree.add(foliage3);

        return tree;
    }

    // Create a street lamp
    function createStreetLamp(): THREE.Group {
        const lamp = new THREE.Group();

        // Pole
        const poleGeometry = new THREE.CylinderGeometry(0.08, 0.08, 2.5, 8);
        const poleMaterial = new THREE.MeshStandardMaterial({
            color: 0x555555,
            metalness: 0.8,
            roughness: 0.2,
        });
        const pole = new THREE.Mesh(poleGeometry, poleMaterial);
        pole.position.y = 1.25;
        lamp.add(pole);

        // Lamp head (box shape)
        const lampHeadGeometry = new THREE.BoxGeometry(0.3, 0.2, 0.3);
        const lampHeadMaterial = new THREE.MeshStandardMaterial({
            color: 0x333333,
        });
        const lampHead = new THREE.Mesh(lampHeadGeometry, lampHeadMaterial);
        lampHead.position.y = 2.5;
        lamp.add(lampHead);

        // Light source (emissive)
        const lightGeometry = new THREE.BoxGeometry(0.25, 0.15, 0.25);
        const lightMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffcc,
        });
        const light = new THREE.Mesh(lightGeometry, lightMaterial);
        light.position.y = 2.4;
        lamp.add(light);

        return lamp;
    }

    // Create roadside fence segment
    function createFence(): THREE.Group {
        const fence = new THREE.Group();
        const postMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
        const railMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });

        // Two posts
        const postGeometry = new THREE.BoxGeometry(0.1, 0.8, 0.1);
        const post1 = new THREE.Mesh(postGeometry, postMaterial);
        post1.position.set(-0.4, 0.4, 0);
        fence.add(post1);

        const post2 = new THREE.Mesh(postGeometry, postMaterial);
        post2.position.set(0.4, 0.4, 0);
        fence.add(post2);

        // Horizontal rails
        const railGeometry = new THREE.BoxGeometry(0.9, 0.05, 0.05);
        const rail1 = new THREE.Mesh(railGeometry, railMaterial);
        rail1.position.y = 0.3;
        fence.add(rail1);

        const rail2 = new THREE.Mesh(railGeometry, railMaterial);
        rail2.position.y = 0.6;
        fence.add(rail2);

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

    // Create player car
    function createCar(): THREE.Group {
        const car = new THREE.Group();

        // Car body
        const bodyGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width,
            GAME_CONFIG.CAR_SIZE.height,
            GAME_CONFIG.CAR_SIZE.depth
        );
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: COLORS.CAR,
            metalness: 0.6,
            roughness: 0.4,
        });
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

        // Windshield (front)
        const windshieldGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width * 0.68,
            GAME_CONFIG.CAR_SIZE.height * 0.5,
            0.05
        );
        const glassMaterial = new THREE.MeshStandardMaterial({
            color: 0x88ccff,
            transparent: true,
            opacity: 0.4,
            metalness: 0.9,
            roughness: 0.1,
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

        // Headlights (front)
        const headlightGeometry = new THREE.BoxGeometry(0.15, 0.15, 0.1);
        const headlightMaterial = new THREE.MeshBasicMaterial({ color: 0xffffee });

        const leftHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
        leftHeadlight.position.set(-0.45, 0.35, 1.05);
        car.add(leftHeadlight);

        const rightHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
        rightHeadlight.position.set(0.45, 0.35, 1.05);
        car.add(rightHeadlight);

        // Taillights (rear)
        const taillightGeometry = new THREE.BoxGeometry(0.15, 0.15, 0.08);
        const taillightMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });

        const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
        leftTaillight.position.set(-0.45, 0.35, -1.04);
        car.add(leftTaillight);

        const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
        rightTaillight.position.set(0.45, 0.35, -1.04);
        car.add(rightTaillight);

        // Front bumper
        const bumperGeometry = new THREE.BoxGeometry(
            GAME_CONFIG.CAR_SIZE.width + 0.1,
            0.15,
            0.2
        );
        const bumperMaterial = new THREE.MeshStandardMaterial({
            color: 0x333333,
            metalness: 0.7,
            roughness: 0.3,
        });
        const frontBumper = new THREE.Mesh(bumperGeometry, bumperMaterial);
        frontBumper.position.set(0, 0.15, 1.1);
        car.add(frontBumper);

        // Rear bumper
        const rearBumper = new THREE.Mesh(bumperGeometry, bumperMaterial);
        rearBumper.position.set(0, 0.15, -1.1);
        car.add(rearBumper);

        // Wheels (improved with rims)
        const wheelGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 16);
        const wheelMaterial = new THREE.MeshStandardMaterial({
            color: 0x222222,
            metalness: 0.3,
            roughness: 0.8,
        });

        // Rim geometry
        const rimGeometry = new THREE.CylinderGeometry(0.12, 0.12, 0.16, 8);
        const rimMaterial = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            metalness: 0.9,
            roughness: 0.2,
        });

        const wheelPositions = [
            { x: -0.5, z: 0.6 },
            { x: 0.5, z: 0.6 },
            { x: -0.5, z: -0.6 },
            { x: 0.5, z: -0.6 },
        ];

        wheelPositions.forEach((pos) => {
            // Wheel tire
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, 0.2, pos.z);
            car.add(wheel);

            // Wheel rim
            const rim = new THREE.Mesh(rimGeometry, rimMaterial);
            rim.rotation.z = Math.PI / 2;
            rim.position.set(pos.x, 0.2, pos.z);
            car.add(rim);
        });

        return car;
    }

    // Create obstacle
    function createObstacle(lane: number): THREE.Group {
        const obstacle = new THREE.Group();
        const obstacleType = Math.random();

        if (obstacleType < 0.4) {
            // Static car obstacle (improved)
            const bodyGeometry = new THREE.BoxGeometry(1.2, 0.7, 2);
            const bodyMaterial = new THREE.MeshStandardMaterial({
                color: COLORS.OBSTACLE_CAR,
                metalness: 0.5,
                roughness: 0.5,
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

            // Windows (transparent)
            const windowGeometry = new THREE.BoxGeometry(0.88, 0.35, 0.05);
            const windowMaterial = new THREE.MeshStandardMaterial({
                color: 0x88ccff,
                transparent: true,
                opacity: 0.3,
            });
            const rearWindow = new THREE.Mesh(windowGeometry, windowMaterial);
            rearWindow.position.y = 0.75;
            rearWindow.position.z = -0.72;
            obstacle.add(rearWindow);

            // Simple wheels
            const wheelGeometry = new THREE.CylinderGeometry(0.18, 0.18, 0.12, 8);
            const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });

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
            });
        } else if (obstacleType < 0.7) {
            // Traffic cone (improved with stripes)
            const coneGeometry = new THREE.ConeGeometry(0.35, 0.9, 8);
            const coneMaterial = new THREE.MeshStandardMaterial({
                color: COLORS.OBSTACLE_CONE,
            });
            const cone = new THREE.Mesh(coneGeometry, coneMaterial);
            cone.position.y = 0.45;
            obstacle.add(cone);

            // White stripes on cone
            const stripeGeometry = new THREE.RingGeometry(0.25, 0.3, 8);
            const stripeMaterial = new THREE.MeshBasicMaterial({
                color: 0xffffff,
                side: THREE.DoubleSide,
            });

            [0.3, 0.6].forEach((yPos) => {
                const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
                stripe.rotation.x = Math.PI / 2;
                stripe.position.y = yPos;
                obstacle.add(stripe);
            });

            // Cone base
            const baseGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.05, 8);
            const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });
            const base = new THREE.Mesh(baseGeometry, baseMaterial);
            base.position.y = 0.025;
            obstacle.add(base);
        } else {
            // Barrier/roadblock
            const barrierGroup = new THREE.Group();

            // Support posts
            const postGeometry = new THREE.BoxGeometry(0.1, 0.8, 0.1);
            const postMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc });

            const leftPost = new THREE.Mesh(postGeometry, postMaterial);
            leftPost.position.set(-0.5, 0.4, 0);
            barrierGroup.add(leftPost);

            const rightPost = new THREE.Mesh(postGeometry, postMaterial);
            rightPost.position.set(0.5, 0.4, 0);
            barrierGroup.add(rightPost);

            // Striped bar
            const barGeometry = new THREE.BoxGeometry(1.1, 0.15, 0.15);
            const barMaterial = new THREE.MeshStandardMaterial({
                color: 0xff6b35,
            });
            const bar = new THREE.Mesh(barGeometry, barMaterial);
            bar.position.y = 0.5;
            barrierGroup.add(bar);

            // White stripes on bar
            for (let i = 0; i < 3; i++) {
                const stripeGeometry = new THREE.BoxGeometry(0.15, 0.16, 0.16);
                const stripeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
                const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
                stripe.position.set(-0.4 + i * 0.4, 0.5, 0);
                barrierGroup.add(stripe);
            }

            obstacle.add(barrierGroup);
        }

        obstacle.position.x = GAME_CONFIG.LANE_POSITIONS[lane];
        obstacle.position.z = GAME_CONFIG.SPAWN_DISTANCE;

        return obstacle;
    }

    // Create coin
    function createCoin(lane: number): THREE.Group {
        const coinGroup = new THREE.Group();

        // Main coin ring (Torus)
        const geometry = new THREE.TorusGeometry(
            GAME_CONFIG.COIN_SIZE,
            GAME_CONFIG.COIN_SIZE * 0.25,
            12,
            24
        );
        const material = new THREE.MeshStandardMaterial({
            color: COLORS.COIN,
            metalness: 1.0,
            roughness: 0.1,
            emissive: 0xffaa00,
            emissiveIntensity: 0.3,
        });
        const coinRing = new THREE.Mesh(geometry, material);
        coinGroup.add(coinRing);

        // Inner star decoration
        const starShape = new THREE.Shape();
        const starPoints = 5;
        const outerRadius = 0.3;
        const innerRadius = 0.15;

        for (let i = 0; i < starPoints * 2; i++) {
            const angle = (i * Math.PI) / starPoints;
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

        const starGeometry = new THREE.ShapeGeometry(starShape);
        const starMaterial = new THREE.MeshBasicMaterial({
            color: 0xffd700,
            side: THREE.DoubleSide,
        });
        const star = new THREE.Mesh(starGeometry, starMaterial);
        coinGroup.add(star);

        // Add point light for glow effect
        const pointLight = new THREE.PointLight(0xffd700, 0.5, 3);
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
