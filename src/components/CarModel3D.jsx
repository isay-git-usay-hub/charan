import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function CarModel3D({ color = "#3b82f6", rotation = 0 }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef} rotation={[0, rotation, 0]}>
      {/* Main Body - Lower */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[4.5, 0.6, 2.2]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Main Body - Upper */}
      <mesh position={[0.3, 0.8, 0]}>
        <boxGeometry args={[3.5, 0.4, 2]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Windshield/Cabin */}
      <mesh position={[0.5, 1.3, 0]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[1.8, 0.7, 1.9]} />
        <meshPhysicalMaterial 
          color="#0a0a0a"
          metalness={0.95}
          roughness={0.05}
          transparent={true}
          opacity={0.3}
          envMapIntensity={2}
        />
      </mesh>

      {/* Front Hood */}
      <mesh position={[2, 0.5, 0]}>
        <boxGeometry args={[0.8, 0.3, 2]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>

      {/* Rear Spoiler */}
      <mesh position={[-2, 1.4, 0]}>
        <boxGeometry args={[0.3, 0.05, 2.5]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.85}
          roughness={0.15}
        />
      </mesh>
      <mesh position={[-2, 1.1, 0]}>
        <boxGeometry args={[0.1, 0.6, 0.15]} />
        <meshPhysicalMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Side Mirrors */}
      {[-1, 1].map((side, i) => (
        <mesh key={`mirror-${i}`} position={[0.8, 1.3, side * 1.1]}>
          <boxGeometry args={[0.2, 0.15, 0.3]} />
          <meshPhysicalMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* Wheels */}
      {[
        [-1.5, 0, 1.2],
        [1.5, 0, 1.2],
        [-1.5, 0, -1.2],
        [1.5, 0, -1.2]
      ].map((pos, i) => (
        <group key={i} position={pos}>
          {/* Tire */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.45, 0.45, 0.4, 32]} />
            <meshPhysicalMaterial 
              color="#1a1a1a"
              metalness={0.3}
              roughness={0.8}
            />
          </mesh>
          {/* Rim */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.42, 6]} />
            <meshPhysicalMaterial 
              color="#c0c0c0"
              metalness={1}
              roughness={0.1}
            />
          </mesh>
        </group>
      ))}

      {/* Headlights */}
      {[-0.8, 0.8].map((side, i) => (
        <mesh key={`light-${i}`} position={[2.4, 0.5, side]}>
          <boxGeometry args={[0.1, 0.2, 0.3]} />
          <meshStandardMaterial 
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}

      {/* Taillights */}
      {[-0.7, 0.7].map((side, i) => (
        <mesh key={`tail-${i}`} position={[-2.2, 0.5, side]}>
          <boxGeometry args={[0.1, 0.15, 0.4]} />
          <meshStandardMaterial 
            color="#ff0000"
            emissive="#ff0000"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}

      {/* Exhaust pipes */}
      {[-0.6, 0.6].map((side, i) => (
        <mesh key={`exhaust-${i}`} position={[-2.3, 0.1, side]} rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.3, 16]} />
          <meshPhysicalMaterial 
            color="#404040"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Underglow effect */}
      <pointLight position={[0, -0.2, 0]} color={color} intensity={0.5} distance={3} />
    </group>
  );
}
