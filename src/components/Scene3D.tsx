'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles, Box, Float } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

function MovingStars() {
    const starsRef = useRef<THREE.Group>(null);
    useFrame((state) => {
        if (starsRef.current) {
            starsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
            starsRef.current.rotation.x = state.clock.elapsedTime * 0.02;
        }
    });
    return (
        <group ref={starsRef}>
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        </group>
    );
}

function AtmosphericFog() {
    return <fog attach="fog" args={['#000000', 5, 30]} />;
}

// ... imports

function GiftBox({ onClick }: { onClick: () => void }) {
    const mesh = useRef<THREE.Group>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.01;
            mesh.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group
                ref={mesh}
                onClick={(e) => { e.stopPropagation(); onClick(); }}
                onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
                onPointerOut={() => { document.body.style.cursor = 'default'; setHovered(false); }}
                scale={hovered ? 1.2 : 1}
            >
                <Box args={[0.6, 0.6, 0.6]}>
                    <meshStandardMaterial color="#D90429" roughness={0.3} metalness={0.1} />
                </Box>
                <Box args={[0.62, 0.62, 0.1]} position={[0, 0, 0]}>
                    <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
                </Box>
                <Box args={[0.1, 0.62, 0.62]} position={[0, 0, 0]}>
                    <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
                </Box>
                <group position={[0, 0.35, 0]}>
                    <Box args={[0.2, 0.08, 0.08]} position={[-0.1, 0, 0]} rotation={[0, 0, 0.5]}>
                        <meshStandardMaterial color="#FFD700" metalness={0.8} />
                    </Box>
                    <Box args={[0.2, 0.08, 0.08]} position={[0.1, 0, 0]} rotation={[0, 0, -0.5]}>
                        <meshStandardMaterial color="#FFD700" metalness={0.8} />
                    </Box>
                </group>
            </group>
        </Float>
    );
}

export default function Scene3D({ showGiftBox, onGiftClick, isMobile }: { showGiftBox?: boolean, onGiftClick?: () => void, isMobile?: boolean }) {
    return (
        <div className="fixed inset-0 z-[-1]">
            <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
                <AtmosphericFog />
                <MovingStars />

                <ambientLight intensity={0.5} />
                <spotLight position={[5, 5, 5]} intensity={5} color="#fff" angle={0.5} />

                <Sparkles count={200} size={2} speed={0.5} opacity={0.5} scale={[20, 20, 10]} color="#FFD700" />
                <Sparkles count={100} size={4} speed={0.2} opacity={0.3} scale={[30, 30, 20]} color="#FFFFFF" />

                {/* Multiple Gift Boxes - Responsive Positions */}
                {showGiftBox && onGiftClick && (
                    isMobile ? (
                        // Mobile Positions: Closer to center but still distributed
                        <>
                            {/* Removed Top Boxes to avoid text overlap as requested */}

                            <group position={[-1.5, -2, 0]}> {/* Bottom Left Mobile */}
                                <GiftBox onClick={onGiftClick} />
                            </group>
                            <group position={[1.5, -2, 0]}> {/* Bottom Right Mobile */}
                                <GiftBox onClick={onGiftClick} />
                            </group>
                            <group position={[0, -1.5, 1]}> {/* Bottom Center Mobile */}
                                <GiftBox onClick={onGiftClick} />
                            </group>
                        </>
                    ) : (
                        // PC Positions: Far corners
                        <>
                            <group position={[-9, 4.5, 0]}>
                                <GiftBox onClick={onGiftClick} />
                            </group>
                            <group position={[9, 4.5, 0]}>
                                <GiftBox onClick={onGiftClick} />
                            </group>
                            <group position={[-9, -4, 0]}>
                                <GiftBox onClick={onGiftClick} />
                            </group>
                            <group position={[9, -4, 0]}>
                                <GiftBox onClick={onGiftClick} />
                            </group>
                        </>
                    )
                )}
            </Canvas>
        </div>
    );
}
