import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function RealCarModel({ color = "#e8f4f8", rotation = 0 }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef} rotation={[0, rotation, 0]} scale={1.1}>
      {/* Detailed Hypercar Body */}
      
      {/* Main Body - Lower (wider, more aggressive) */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[5, 0.5, 2.4]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.95}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Main Body - Mid Section */}
      <mesh position={[0.2, 0.75, 0]} castShadow>
        <boxGeometry args={[4, 0.35, 2.1]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.95}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Body Side Curves */}
      {[-1.25, 1.25].map((z, i) => (
        <mesh key={`curve-${i}`} position={[0, 0.5, z]} castShadow>
          <boxGeometry args={[4.5, 0.3, 0.15]} />
          <meshPhysicalMaterial 
            color={color}
            metalness={0.95}
            roughness={0.05}
            clearcoat={1}
          />
        </mesh>
      ))}

      {/* Cabin/Cockpit - Sleek Design */}
      <mesh position={[0.8, 1.15, 0]} rotation={[-0.15, 0, 0]} castShadow>
        <boxGeometry args={[1.8, 0.65, 2]} />
        <meshPhysicalMaterial 
          color="#0a0a0a"
          metalness={0.98}
          roughness={0.02}
          transparent={true}
          opacity={0.3}
          transmission={0.95}
          thickness={0.5}
        />
      </mesh>

      {/* Cabin Roof */}
      <mesh position={[0.8, 1.45, 0]} castShadow>
        <boxGeometry args={[1.6, 0.08, 1.95]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.95}
          roughness={0.05}
          clearcoat={1}
        />
      </mesh>

      {/* Rear Window */}
      <mesh position={[-0.5, 1.2, 0]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[1.2, 0.5, 1.95]} />
        <meshPhysicalMaterial 
          color="#0a0a0a"
          metalness={0.98}
          roughness={0.02}
          transparent={true}
          opacity={0.3}
          transmission={0.95}
        />
      </mesh>

      {/* Front Hood - Sculpted */}
      <mesh position={[2.3, 0.55, 0]} castShadow>
        <boxGeometry args={[0.8, 0.35, 2.1]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.95}
          roughness={0.05}
          clearcoat={1}
        />
      </mesh>

      {/* Hood Air Vents */}
      {[-0.5, 0.5].map((z, i) => (
        <mesh key={`vent-${i}`} position={[2.2, 0.73, z]} castShadow>
          <boxGeometry args={[0.4, 0.02, 0.3]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}

      {/* Front Bumper - Aggressive */}
      <mesh position={[2.8, 0.25, 0]} castShadow>
        <boxGeometry args={[0.15, 0.35, 2.5]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Front Splitter */}
      <mesh position={[2.85, 0.05, 0]} castShadow>
        <boxGeometry args={[0.3, 0.03, 2.6]} />
        <meshPhysicalMaterial 
          color="#0a0a0a"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Rear Spoiler - Large Active Aero */}
      <mesh position={[-2.3, 1.6, 0]} castShadow>
        <boxGeometry args={[0.25, 0.06, 2.8]} />
        <meshPhysicalMaterial 
          color={color}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>

      {/* Spoiler Endplates */}
      {[-1.45, 1.45].map((z, i) => (
        <mesh key={`endplate-${i}`} position={[-2.3, 1.35, z]} castShadow>
          <boxGeometry args={[0.25, 0.5, 0.08]} />
          <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* Spoiler Supports - Aerodynamic */}
      {[-1, 0, 1].map((z, i) => (
        <mesh key={`spoiler-${i}`} position={[-2.2, 1.25, z]} castShadow>
          <boxGeometry args={[0.08, 0.65, 0.08]} />
          <meshPhysicalMaterial color={color} metalness={0.85} roughness={0.15} />
        </mesh>
      ))}

      {/* Side Skirts */}
      {[-1.15, 1.15].map((z, i) => (
        <mesh key={`skirt-${i}`} position={[0, 0.15, z]} castShadow>
          <boxGeometry args={[4, 0.15, 0.1]} />
          <meshPhysicalMaterial color={color} metalness={0.85} roughness={0.15} />
        </mesh>
      ))}

      {/* Side Mirrors */}
      {[-1.1, 1.1].map((side, i) => (
        <group key={`mirror-${i}`}>
          <mesh position={[1, 1.3, side]} castShadow>
            <boxGeometry args={[0.15, 0.1, 0.25]} />
            <meshPhysicalMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[1.05, 1.3, side * 1.15]} castShadow>
            <boxGeometry args={[0.05, 0.08, 0.15]} />
            <meshPhysicalMaterial color={color} metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Wheels - Performance Design */}
      {[
        [-1.8, 0, 1.35],
        [1.8, 0, 1.35],
        [-1.8, 0, -1.35],
        [1.8, 0, -1.35]
      ].map((pos, i) => (
        <group key={i} position={pos}>
          {/* Tire - Low Profile */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.3, 32]} />
            <meshPhysicalMaterial 
              color="#0a0a0a"
              metalness={0.2}
              roughness={0.9}
            />
          </mesh>
          
          {/* Rim - Multi-Spoke Design */}
          {[0, 60, 120, 180, 240, 300].map((angle, j) => (
            <mesh 
              key={`spoke-${j}`}
              rotation={[0, (angle * Math.PI) / 180, Math.PI / 2]} 
              position={[0, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.35, 0.08, 0.32]} />
              <meshPhysicalMaterial 
                color="#e0e0e0"
                metalness={1}
                roughness={0.05}
              />
            </mesh>
          ))}
          
          {/* Rim Center Cap */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.33, 32]} />
            <meshPhysicalMaterial 
              color="#202020"
              metalness={0.95}
              roughness={0.1}
            />
          </mesh>
          
          {/* Brake Disc - Drilled */}
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, pos[0] > 0 ? -0.13 : 0.13]} castShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.03, 32]} />
            <meshPhysicalMaterial 
              color="#707070"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          
          {/* Brake Caliper */}
          <mesh position={[0.35, 0, pos[0] > 0 ? -0.1 : 0.1]} castShadow>
            <boxGeometry args={[0.15, 0.25, 0.12]} />
            <meshPhysicalMaterial 
              color="#ff0000"
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Headlights - LED Matrix */}
      {[-0.95, 0.95].map((side, i) => (
        <group key={`headlight-group-${i}`}>
          <mesh position={[2.7, 0.55, side]} castShadow>
            <boxGeometry args={[0.12, 0.3, 0.45]} />
            <meshStandardMaterial 
              color="#e0f7ff"
              emissive="#ffffff"
              emissiveIntensity={1}
              transparent={true}
              opacity={0.9}
            />
          </mesh>
          {/* LED Strip */}
          <mesh position={[2.71, 0.68, side]}>
            <boxGeometry args={[0.1, 0.04, 0.4]} />
            <meshStandardMaterial 
              color="#00d9ff"
              emissive="#00d9ff"
              emissiveIntensity={2}
            />
          </mesh>
        </group>
      ))}

      {/* Taillights */}
      {[-0.75, 0.75].map((side, i) => (
        <mesh key={`taillight-${i}`} position={[-2.3, 0.6, side]} castShadow>
          <boxGeometry args={[0.1, 0.2, 0.45]} />
          <meshStandardMaterial 
            color="#ff0000"
            emissive="#ff0000"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}

      {/* Exhaust pipes */}
      {[-0.7, -0.4, 0.4, 0.7].map((side, i) => (
        <mesh key={`exhaust-${i}`} position={[-2.4, 0.15, side]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 0.25, 16]} />
          <meshPhysicalMaterial 
            color="#404040"
            metalness={0.95}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Front Air Intakes */}
      {[-0.8, 0.8].map((side, i) => (
        <mesh key={`intake-${i}`} position={[2.4, 0.3, side]} castShadow>
          <boxGeometry args={[0.2, 0.2, 0.4]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}

      {/* Rear Diffuser */}
      <mesh position={[-2.2, 0.1, 0]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.3, 0.2, 1.8]} />
        <meshPhysicalMaterial color="#0a0a0a" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Underglow effect */}
      <pointLight position={[0, -0.2, 0]} color={color} intensity={0.8} distance={4} />
    </group>
  );
}
