'use client';

import { useRef, useState } from 'react';
import { Game } from '@/types/game';
import Image from 'next/image';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Torus, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

interface GameDetailModalProps {
  game: Game | null;
  isOpen: boolean;
  onClose: () => void;
}

// Animated 3D sphere component
function AnimatedSphere({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

// Animated 3D box component
function AnimatedBox({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.4;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1.5}>
      <Box ref={meshRef} args={[1.2, 1.2, 1.2]} position={position}>
        <meshStandardMaterial
          color={color}
          roughness={0.1}
          metalness={0.9}
        />
      </Box>
    </Float>
  );
}

// Animated 3D torus component
function AnimatedTorus({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.5;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={2} floatIntensity={1}>
      <Torus ref={meshRef} args={[1, 0.4, 16, 32]} position={position}>
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.7}
        />
      </Torus>
    </Float>
  );
}

// 3D Scene with multiple objects
function Scene3D({ platform }: { platform: string }) {
  // Different 3D configurations based on platform
  const getSceneConfig = () => {
    switch (platform) {
      case 'PC':
        return {
          objects: [
            { type: 'box', position: [-2, 0, 0] as [number, number, number], color: '#3b82f6' },
            { type: 'sphere', position: [2, 0, 0] as [number, number, number], color: '#60a5fa' },
            { type: 'torus', position: [0, 0, -1] as [number, number, number], color: '#2563eb' },
          ],
          bgColor: '#1e293b',
        };
      case 'Console':
        return {
          objects: [
            { type: 'sphere', position: [-2, 0, 0] as [number, number, number], color: '#a855f7' },
            { type: 'torus', position: [2, 0, 0] as [number, number, number], color: '#c084fc' },
            { type: 'box', position: [0, 0, -1] as [number, number, number], color: '#7c3aed' },
          ],
          bgColor: '#1e1b4b',
        };
      case 'Mobile':
        return {
          objects: [
            { type: 'torus', position: [-2, 0, 0] as [number, number, number], color: '#10b981' },
            { type: 'box', position: [2, 0, 0] as [number, number, number], color: '#34d399' },
            { type: 'sphere', position: [0, 0, -1] as [number, number, number], color: '#059669' },
          ],
          bgColor: '#064e3b',
        };
      default:
        return {
          objects: [
            { type: 'sphere', position: [0, 0, 0] as [number, number, number], color: '#3b82f6' },
          ],
          bgColor: '#1e293b',
        };
    }
  };

  const config = getSceneConfig();

  return (
    <>
      <color attach="background" args={[config.bgColor]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      {config.objects.map((obj, index) => {
        if (obj.type === 'sphere') {
          return <AnimatedSphere key={index} position={obj.position} color={obj.color} />;
        } else if (obj.type === 'box') {
          return <AnimatedBox key={index} position={obj.position} color={obj.color} />;
        } else if (obj.type === 'torus') {
          return <AnimatedTorus key={index} position={obj.position} color={obj.color} />;
        }
        return null;
      })}
      
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
}

// Main Game Detail Modal component
export default function GameDetailModal({ game, isOpen, onClose }: GameDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'details'>('overview');

  if (!isOpen || !game) return null;

  // Platform badge color
  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'PC':
        return 'bg-blue-600';
      case 'Console':
        return 'bg-purple-600';
      case 'Mobile':
        return 'bg-green-600';
      default:
        return 'bg-zinc-600';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-90 transition-opacity backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-zinc-900 rounded-xl max-w-6xl w-full shadow-2xl overflow-hidden">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 text-zinc-400 hover:text-white transition bg-zinc-800/50 hover:bg-zinc-800 rounded-full p-2"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Side - 3D Scene */}
            <div className="relative h-96 md:h-auto bg-zinc-950">
              <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <Scene3D platform={game.platform} />
              </Canvas>
              
              {/* Overlay Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`${getPlatformColor(
                      game.platform
                    )} text-white text-xs font-semibold px-3 py-1 rounded-full`}
                  >
                    {game.platform}
                  </span>
                  {game.featured && (
                    <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                      FEATURED
                    </span>
                  )}
                </div>
                <div className="text-zinc-400 text-sm font-mono">
                  Game ID: {game.id}
                </div>
              </div>
            </div>

            {/* Right Side - Game Info */}
            <div className="p-8 flex flex-col">
              {/* Title */}
              <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
                {game.title}
              </h2>

              {/* Tabs */}
              <div className="flex gap-4 mb-6 border-b border-zinc-800">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`pb-3 px-2 font-semibold transition ${
                    activeTab === 'overview'
                      ? 'text-blue-500 border-b-2 border-blue-500'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-3 px-2 font-semibold transition ${
                    activeTab === 'details'
                      ? 'text-blue-500 border-b-2 border-blue-500'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Details
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto">
                {activeTab === 'overview' ? (
                  <div className="space-y-6">
                    {/* Description */}
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">
                        Description
                      </h3>
                      <p className="text-zinc-300 leading-relaxed">
                        {game.description}
                      </p>
                    </div>

                    {/* Game Cover */}
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">
                        Cover Art
                      </h3>
                      <div className="relative aspect-[3/4] max-w-xs rounded-lg overflow-hidden">
                        <Image
                          src={game.coverImage}
                          alt={game.title}
                          fill
                          className="object-cover"
                          sizes="300px"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Technical Details */}
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">
                        Technical Information
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between py-2 border-b border-zinc-800">
                          <span className="text-zinc-400">Game ID</span>
                          <span className="text-white font-mono">{game.id}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-zinc-800">
                          <span className="text-zinc-400">Platform</span>
                          <span className="text-white">{game.platform}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-zinc-800">
                          <span className="text-zinc-400">Status</span>
                          <span className="text-green-500">Active</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-zinc-800">
                          <span className="text-zinc-400">Featured</span>
                          <span className="text-white">
                            {game.featured ? 'Yes' : 'No'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* System Requirements (Mock) */}
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">
                        System Requirements
                      </h3>
                      <div className="bg-zinc-800 rounded-lg p-4 space-y-2 text-sm">
                        <p className="text-zinc-300">
                          <span className="text-zinc-400">OS:</span> {game.platform === 'PC' ? 'Windows 10/11' : game.platform === 'Console' ? 'Compatible Console' : 'iOS/Android'}
                        </p>
                        <p className="text-zinc-300">
                          <span className="text-zinc-400">Storage:</span> 50 GB available space
                        </p>
                        <p className="text-zinc-300">
                          <span className="text-zinc-400">Memory:</span> 8 GB RAM
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6 pt-6 border-t border-zinc-800">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition">
                  Add to Library
                </button>
                <button className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-3 px-6 rounded-lg transition">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
