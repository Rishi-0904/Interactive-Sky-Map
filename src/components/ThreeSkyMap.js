import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Stars as DreiStars, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useSkyData } from '../contexts/SkyDataContext';
import { useLocation } from '../contexts/LocationContext';
import { raDecToVector3, calculateLST } from '../utils/astroUtils';
import { starCatalog } from '../data/starCatalog';
import { constellationData } from '../data/constellations';

// Helper to convert spectral class to color
const getStarColor = (spectralClass) => {
    if (!spectralClass) return '#ffffff';
    const type = spectralClass.charAt(0);
    const colorMap = {
        'O': '#9bb0ff', // Blue
        'B': '#aabfff', // Blue-white
        'A': '#cad7ff', // White
        'F': '#f8f7ff', // Yellow-white
        'G': '#fff4ea', // Yellow (like our Sun)
        'K': '#ffd2a1', // Orange
        'M': '#ffad51', // Red
        'W': '#9bb0ff'  // Wolf-Rayet (blue)
    };
    return colorMap[type] || '#ffffff';
};

// Beautiful glowing star field with proper magnitudes
const StarField = ({ stars }) => {
    // Generate soft glow texture for stars
    const starTexture = useMemo(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');

        // Create radial gradient for realistic star glow
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.1, 'rgba(255, 255, 255, 0.9)');
        gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.5)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.15)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);

        return new THREE.CanvasTexture(canvas);
    }, []);

    const [positions, colors, sizes] = useMemo(() => {
        const pos = [];
        const col = [];
        const siz = [];

        stars.forEach(star => {
            const [x, y, z] = raDecToVector3(star.ra, star.dec, 400);
            pos.push(x, y, z);

            const color = new THREE.Color(getStarColor(star.spectralClass));
            col.push(color.r, color.g, color.b);

            // Brighter stars (lower magnitude) should be larger
            // Magnitude scale: -1.5 (Sirius) to 6 (dim)
            const size = Math.max(2, (7 - star.magnitude) * 3);
            siz.push(size);
        });

        return [new Float32Array(pos), new Float32Array(col), new Float32Array(siz)];
    }, [stars]);

    if (positions.length === 0) return null;

    return (
        <points>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
                <bufferAttribute attach="attributes-size" count={sizes.length} array={sizes} itemSize={1} />
            </bufferGeometry>
            <pointsMaterial
                map={starTexture}
                size={2}
                sizeAttenuation={true}
                vertexColors
                transparent
                alphaTest={0.001}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
};

// Celestial coordinate grid
const CelestialGrid = () => {
    return (
        <group>
            {/* Wireframe sphere for coordinate reference */}
            <mesh>
                <sphereGeometry args={[395, 24, 12]} />
                <meshBasicMaterial
                    color="#1e3a5f"
                    wireframe
                    transparent
                    opacity={0.08}
                />
            </mesh>
        </group>
    );
};

// Planet component with glow
const Planet = ({ ra, dec, name, magnitude, color }) => {
    const position = useMemo(() => raDecToVector3(ra, dec, 390), [ra, dec]);
    const size = Math.max(1.5, (6 - (magnitude || 0)) * 0.8);
    const planetColor = color || '#FFE4B5';

    return (
        <group position={position}>
            {/* Planet sphere */}
            <mesh>
                <sphereGeometry args={[size, 16, 16]} />
                <meshBasicMaterial color={planetColor} />
            </mesh>
            {/* Glow effect */}
            <mesh scale={1.5}>
                <sphereGeometry args={[size, 16, 16]} />
                <meshBasicMaterial
                    color={planetColor}
                    transparent
                    opacity={0.3}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
            {/* Label */}
            <Html distanceFactor={15} style={{ pointerEvents: 'none' }}>
                <div className="bg-black/70 text-yellow-200 px-2 py-1 rounded text-xs font-medium whitespace-nowrap shadow-lg border border-yellow-500/30">
                    {name}
                </div>
            </Html>
        </group>
    );
};

// Constellation lines and labels - using FULL star catalog
const ConstellationLines = () => {
    // Use the FULL star catalog directly for constellation positions
    const constellationsWithStars = useMemo(() => {
        return constellationData.map(constellation => ({
            ...constellation,
            stars: constellation.stars.map(starId =>
                starCatalog.find(star => star.id === starId)
            ).filter(Boolean)
        }));
    }, []);

    return (
        <group>
            {constellationsWithStars.map((constellation) => (
                <React.Fragment key={constellation.id}>
                    {/* Draw lines between stars */}
                    {constellation.connections && constellation.connections.map((connection, index) => {
                        const startStar = starCatalog.find(s => s.id === connection[0]);
                        const endStar = starCatalog.find(s => s.id === connection[1]);

                        if (!startStar || !endStar) return null;

                        const startPos = raDecToVector3(startStar.ra, startStar.dec, 398);
                        const endPos = raDecToVector3(endStar.ra, endStar.dec, 398);

                        return (
                            <Line
                                key={`${constellation.id}-line-${index}`}
                                points={[startPos, endPos]}
                                color="#4fc3f7"
                                lineWidth={1.5}
                                transparent
                                opacity={0.6}
                            />
                        );
                    })}

                    {/* Constellation name label */}
                    {constellation.stars.length > 0 && (
                        <Html
                            position={raDecToVector3(
                                constellation.stars.reduce((sum, s) => sum + (s?.ra || 0), 0) / constellation.stars.length,
                                constellation.stars.reduce((sum, s) => sum + (s?.dec || 0), 0) / constellation.stars.length,
                                398
                            )}
                            distanceFactor={20}
                            style={{ pointerEvents: 'none' }}
                        >
                            <div className="text-cyan-300/80 text-sm font-light tracking-[0.3em] uppercase whitespace-nowrap select-none drop-shadow-lg">
                                {constellation.name}
                            </div>
                        </Html>
                    )}
                </React.Fragment>
            ))}
        </group>
    );
};

// Celestial sphere rotation based on observer location and time
const CelestialSphere = ({ children, latitude, longitude, currentTime }) => {
    const groupRef = useRef();

    useFrame(() => {
        if (groupRef.current && currentTime) {
            const lst = calculateLST(currentTime, longitude);
            const lstRad = THREE.MathUtils.degToRad(lst);
            const latRad = THREE.MathUtils.degToRad(latitude - 90);

            groupRef.current.rotation.order = 'YXZ';
            groupRef.current.rotation.y = -lstRad - Math.PI / 2;
            groupRef.current.rotation.x = latRad;
            groupRef.current.rotation.z = 0;
        }
    });

    return <group ref={groupRef}>{children}</group>;
};

// Ground plane with horizon
const Ground = () => {
    return (
        <group>
            {/* Ground circle */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
                <circleGeometry args={[500, 64]} />
                <meshBasicMaterial
                    color="#020408"
                    side={THREE.DoubleSide}
                />
            </mesh>
            {/* Horizon glow */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, 0]}>
                <ringGeometry args={[200, 500, 64]} />
                <meshBasicMaterial
                    color="#0a1628"
                    transparent
                    opacity={0.5}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </group>
    );
};

// Cardinal direction markers
const CompassMarkers = () => {
    const directions = [
        { label: 'N', angle: 0, color: '#ef4444' },
        { label: 'E', angle: Math.PI / 2, color: '#ffffff' },
        { label: 'S', angle: Math.PI, color: '#ffffff' },
        { label: 'W', angle: -Math.PI / 2, color: '#ffffff' }
    ];

    return (
        <group position={[0, -1, 0]}>
            {directions.map(({ label, angle, color }) => (
                <Html
                    key={label}
                    position={[Math.sin(angle) * 50, 0, Math.cos(angle) * 50]}
                    style={{ pointerEvents: 'none' }}
                >
                    <div
                        className="text-2xl font-bold select-none"
                        style={{ color, textShadow: '0 0 10px rgba(0,0,0,0.8)' }}
                    >
                        {label}
                    </div>
                </Html>
            ))}
        </group>
    );
};

// Main sky map component
const ThreeSkyMap = () => {
    const { planets, currentTime } = useSkyData();
    const { location } = useLocation();

    // Use location or default to New York
    const lat = location?.latitude || 40.7128;
    const lon = location?.longitude || -74.0060;

    // Always use the full star catalog for consistent display
    const displayStars = starCatalog;

    return (
        <div className="absolute inset-0 w-full h-full">
            <Canvas
                camera={{ position: [0, 0, 0.1], fov: 75, near: 0.1, far: 1000 }}
                gl={{ antialias: true, alpha: false }}
            >
                {/* Deep space background */}
                <color attach="background" args={['#010204']} />

                {/* Subtle ambient light */}
                <ambientLight intensity={0.1} />

                <CelestialSphere latitude={lat} longitude={lon} currentTime={currentTime}>
                    {/* Sky sphere background */}
                    <mesh>
                        <sphereGeometry args={[450, 64, 32]} />
                        <meshBasicMaterial
                            color="#020510"
                            side={THREE.BackSide}
                        />
                    </mesh>

                    {/* Background procedural stars for depth */}
                    <DreiStars
                        radius={420}
                        depth={30}
                        count={3000}
                        factor={3}
                        saturation={0.5}
                        fade
                        speed={0}
                    />

                    {/* Real stars from catalog */}
                    <StarField stars={displayStars} />

                    {/* Celestial coordinate grid */}
                    <CelestialGrid />

                    {/* Constellation lines */}
                    <ConstellationLines />

                    {/* Planets */}
                    {planets && planets.map((p, i) => (
                        <Planet
                            key={p.name || i}
                            name={p.name}
                            ra={p.ra}
                            dec={p.dec}
                            magnitude={p.magnitude}
                            color={p.color}
                        />
                    ))}
                </CelestialSphere>

                {/* Ground and compass */}
                <Ground />
                <CompassMarkers />

                {/* Smooth orbital controls */}
                <OrbitControls
                    makeDefault
                    enablePan={false}
                    enableZoom={true}
                    enableDamping={true}
                    dampingFactor={0.08}
                    zoomSpeed={0.5}
                    minDistance={0.1}
                    maxDistance={100}
                    rotateSpeed={0.4}
                    maxPolarAngle={Math.PI * 0.6}
                    minPolarAngle={Math.PI * 0.1}
                />
            </Canvas>

            {/* UI Overlay */}
            <div className="absolute bottom-6 left-6 text-white/60 text-sm pointer-events-none select-none">
                <p>Drag to look around • Scroll to zoom</p>
            </div>
        </div>
    );
};

export default ThreeSkyMap;
