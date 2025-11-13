import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { carsData } from '../data/carsData';
import RealCarModel from '../components/RealCarModel';

function GalleryCard({ car, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      onClick={onClick}
      className="relative aspect-video bg-darker/80 rounded-xl overflow-hidden cursor-pointer group border border-accent-cyan/30 backdrop-blur-sm"
    >
      {/* 3D Car Preview */}
      <div className="absolute inset-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[4, 2, 6]} />
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
          <spotLight position={[3, 5, 3]} angle={0.5} penumbra={1} intensity={2} color={car.accentColor} />
          <pointLight position={[0, 1, 0]} intensity={1.5} color="#ffffff" />
          
          <RealCarModel color={car.color} rotation={0} />
          
          <OrbitControls 
            enableZoom={false}
            autoRotate
            autoRotateSpeed={2}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent pointer-events-none" />

      {/* Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <div className="bg-darker/95 backdrop-blur-md rounded-lg p-4 border border-accent-cyan/30">
          <h3 className="text-2xl font-orbitron font-bold mb-2" style={{ color: car.accentColor }}>
            {car.name}
          </h3>
          <p className="text-text-secondary mb-3">{car.description}</p>
          <div className="flex gap-4 text-sm">
            <span className="text-text-secondary">
              <span className="text-accent-cyan font-bold">{car.topSpeed}</span> Top Speed
            </span>
            <span className="text-text-secondary">
              <span className="text-accent-cyan font-bold">{car.power}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Hover Border Glow */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          boxShadow: `0 0 30px ${car.accentColor}40`,
          border: `2px solid ${car.accentColor}60`
        }}
      />

      {/* Click Indicator */}
      <div className="absolute top-4 right-4 bg-accent-cyan/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg className="w-6 h-6 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
        </svg>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [selectedCar, setSelectedCar] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-darker via-gray-900/10 to-darker pt-24 px-4 pb-12">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl font-orbitron font-bold bg-gradient-to-r from-accent-cyan to-accent-orange bg-clip-text text-transparent mb-4 text-center">
          Gallery
        </h1>
        <p className="text-xl text-text-secondary text-center mb-12">
          Explore our collection in stunning 3D
        </p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {carsData.map((car, index) => (
            <GalleryCard 
              key={car.id} 
              car={car} 
              index={index}
              onClick={() => setSelectedCar(car)}
            />
          ))}
        </div>
      </motion.div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCar(null)}
            className="fixed inset-0 bg-darker/98 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl h-[80vh] bg-gradient-to-br from-darker to-gray-900/50 rounded-2xl border-2 overflow-hidden"
              style={{ borderColor: selectedCar.accentColor }}
            >
              {/* 3D Car Viewer */}
              <div className="absolute inset-0">
                <Canvas shadows>
                  <color attach="background" args={['#1a1a2e']} />
                  <PerspectiveCamera makeDefault position={[5, 3, 8]} />
                  
                  <ambientLight intensity={1.5} />
                  <directionalLight position={[10, 10, 5]} intensity={2} castShadow color="#ffffff" />
                  <spotLight position={[5, 8, 5]} angle={0.5} penumbra={1} intensity={3} color={selectedCar.accentColor} />
                  <spotLight position={[-5, 5, -5]} angle={0.5} penumbra={1} intensity={1.5} color="#ffffff" />
                  <pointLight position={[0, 2, 5]} intensity={2} color="#ffffff" />
                  <pointLight position={[0, -1, 0]} intensity={1.5} color={selectedCar.accentColor} />
                  <hemisphereLight intensity={0.5} groundColor="#808090" />
                  
                  <RealCarModel color={selectedCar.color} rotation={0} />
                  
                  <OrbitControls 
                    enableZoom={true}
                    minPolarAngle={Math.PI / 4}
                    maxPolarAngle={Math.PI / 2}
                  />
                  
                  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
                    <planeGeometry args={[50, 50]} />
                    <meshStandardMaterial color="#808090" metalness={0.7} roughness={0.3} />
                  </mesh>
                </Canvas>
              </div>

              {/* Info Panel */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-darker via-darker/95 to-transparent p-8">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-3" style={{ color: selectedCar.accentColor }}>
                    {selectedCar.name}
                  </h2>
                  <p className="text-xl text-text-secondary mb-6">{selectedCar.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-darker/80 backdrop-blur-sm rounded-lg p-4 border border-accent-cyan/30">
                      <p className="text-text-secondary text-sm mb-1">Type</p>
                      <p className="text-accent-cyan font-bold">{selectedCar.type}</p>
                    </div>
                    <div className="bg-darker/80 backdrop-blur-sm rounded-lg p-4 border border-accent-cyan/30">
                      <p className="text-text-secondary text-sm mb-1">Top Speed</p>
                      <p className="text-accent-cyan font-bold">{selectedCar.topSpeed}</p>
                    </div>
                    <div className="bg-darker/80 backdrop-blur-sm rounded-lg p-4 border border-accent-cyan/30">
                      <p className="text-text-secondary text-sm mb-1">0-100 km/h</p>
                      <p className="text-accent-cyan font-bold">{selectedCar.acceleration}</p>
                    </div>
                    <div className="bg-darker/80 backdrop-blur-sm rounded-lg p-4 border border-accent-cyan/30">
                      <p className="text-text-secondary text-sm mb-1">Power</p>
                      <p className="text-accent-cyan font-bold">{selectedCar.power}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedCar(null)}
                className="absolute top-6 right-6 bg-darker/80 backdrop-blur-sm text-text-primary hover:text-accent-orange transition-colors p-3 rounded-full border border-accent-cyan/30"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Interaction Hint */}
              <div className="absolute top-6 left-6 bg-darker/80 backdrop-blur-sm rounded-lg p-3 border border-accent-cyan/30">
                <p className="text-text-secondary text-sm">
                  <span className="text-accent-cyan">Drag</span> to rotate • <span className="text-accent-cyan">Scroll</span> to zoom
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
