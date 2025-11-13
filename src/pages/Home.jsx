import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import RealCarModel from '../components/RealCarModel';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-darker via-gray-900/10 to-darker">
        <div className="absolute inset-0 opacity-30">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-accent-cyan rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-orange/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-8"
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-orbitron font-bold mb-4 bg-gradient-to-r from-accent-cyan via-accent-silver to-accent-orange bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Drive the Future
          </motion.h1>
          <p className="text-xl md:text-2xl text-text-secondary font-poppins max-w-2xl mx-auto">
            Experience the next generation of automotive excellence with cutting-edge design and unmatched performance
          </p>
          
          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap justify-center gap-3 mt-6"
          >
            {['Electric Power', 'Zero Emissions', '0-100 in 1.9s'].map((feature, i) => (
              <motion.span
                key={feature}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="px-4 py-2 bg-accent-cyan/10 border border-accent-cyan/30 rounded-full text-accent-cyan text-sm font-poppins backdrop-blur-sm"
              >
                {feature}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* 3D Car Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full max-w-4xl h-96 mb-8"
        >
          <Canvas shadows gl={{ antialias: true, alpha: true }}>
            <color attach="background" args={['#1a1a2e']} />
            <fog attach="fog" args={['#1a1a2e', 10, 50]} />
            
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
              color="#00d9ff"
            />
            <spotLight 
              position={[-5, 5, -5]} 
              angle={0.5} 
              penumbra={1} 
              intensity={1.5}
              color="#ff6b35"
            />
            <pointLight position={[0, 2, 5]} intensity={1.5} color="#ffffff" />
            <pointLight position={[0, -1, 0]} intensity={1} color="#00d9ff" />
            <pointLight position={[0, 1, 0]} intensity={2} color="#ffffff" />
            <hemisphereLight intensity={0.5} groundColor="#808090" />
            
            <RealCarModel carName="Phantom X1" color="#e8f4f8" />
            
            <OrbitControls 
              enableZoom={false} 
              autoRotate 
              autoRotateSpeed={1.5}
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
            <gridHelper args={[50, 50, '#00d9ff', '#505060']} position={[0, -0.49, 0]} />
          </Canvas>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0, 217, 255, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/models')}
            className="px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-orange text-darker font-orbitron font-bold text-lg rounded-full transition-all relative overflow-hidden group"
          >
            <span className="relative z-10">Explore Models</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent-orange to-accent-cyan"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/gallery')}
            className="px-8 py-4 bg-transparent border-2 border-accent-cyan text-accent-cyan font-orbitron font-bold text-lg rounded-full hover:bg-accent-cyan/10 transition-all"
          >
            View Gallery
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
