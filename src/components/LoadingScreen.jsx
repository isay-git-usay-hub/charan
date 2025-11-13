import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-darker z-50 flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-20 h-20 border-4 border-accent-cyan border-t-transparent rounded-full mx-auto mb-4"
        />
        <h2 className="text-2xl font-orbitron font-bold bg-gradient-to-r from-accent-cyan to-accent-orange bg-clip-text text-transparent">
          AutoVerse
        </h2>
        <p className="text-text-secondary mt-2">Loading Experience...</p>
      </div>
    </motion.div>
  );
}
