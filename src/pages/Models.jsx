import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RealCarModel from '../components/RealCarModel';
import { carsData } from '../data/carsData';

gsap.registerPlugin(ScrollTrigger);

function ModelCard({ car, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-4 py-20"
    >
      {/* 3D Model */}
      <div className="w-full md:w-1/2 h-96 mb-8 md:mb-0">
        <Canvas shadows gl={{ antialias: true }}>
          <color attach="background" args={['#1a1a2e']} />
          
          <PerspectiveCamera makeDefault position={[5, 3, 8]} />
          
          {/* Lighting */}
          <ambientLight intensity={1} />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={2}
            castShadow
            color="#ffffff"
          />
          <spotLight 
            position={[5, 8, 5]} 
            angle={0.5} 
            penumbra={1} 
            intensity={3}
            color={car.accentColor}
          />
          <spotLight 
            position={[-5, 5, -5]} 
            angle={0.5} 
            penumbra={1} 
            intensity={1.5}
            color="#ffffff"
          />
          <pointLight position={[0, 2, 5]} intensity={1.5} color="#ffffff" />
          <pointLight position={[0, -1, 0]} intensity={1} color={car.accentColor} />
          <pointLight position={[0, 1, 0]} intensity={2} color="#ffffff" />
          <hemisphereLight intensity={0.5} groundColor="#808090" />
          
          <RealCarModel carName={car.name} color={car.color} rotation={index * 0.5} />
          
          <OrbitControls 
            enableZoom={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 2}
          />
          
          {/* Ground */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
            <planeGeometry args={[50, 50]} />
            <meshStandardMaterial 
              color="#808090" 
              metalness={0.7} 
              roughness={0.3}
              emissive="#404050"
              emissiveIntensity={0.2}
            />
          </mesh>
          {/* Ground grid lines */}
          <gridHelper args={[50, 50, car.accentColor, '#505060']} position={[0, -0.49, 0]} />
        </Canvas>
      </div>

      {/* Info */}
      <div className="w-full md:w-1/2 md:pl-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.2 }}
          className="text-5xl font-orbitron font-bold mb-4"
          style={{ color: car.color }}
        >
          {car.name}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-text-secondary mb-6"
        >
          {car.type}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-text-secondary/80 mb-8"
        >
          {car.description}
        </motion.p>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Top Speed', value: car.topSpeed },
            { label: '0-100 km/h', value: car.acceleration },
            { label: 'Power', value: car.power },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="bg-darker/80 border border-accent-cyan/30 rounded-lg p-4 text-center backdrop-blur-sm"
            >
              <p className="text-2xl font-orbitron font-bold text-accent-cyan">{stat.value}</p>
              <p className="text-sm text-text-secondary mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Models() {
  return (
    <div className="bg-gradient-to-b from-darker via-gray-900/10 to-darker">
      <div className="pt-20">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <h1 className="text-5xl md:text-6xl font-orbitron font-bold bg-gradient-to-r from-accent-cyan to-accent-orange bg-clip-text text-transparent mb-4">
            Our Collection
          </h1>
          <p className="text-xl text-text-secondary">Scroll to explore each masterpiece</p>
        </motion.div>

        {carsData.map((car, index) => (
          <ModelCard key={car.id} car={car} index={index} />
        ))}
      </div>
    </div>
  );
}
