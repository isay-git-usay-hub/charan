import { motion } from 'framer-motion';
import { carsData } from '../data/carsData';

export default function Specs() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-darker via-gray-900/10 to-darker pt-24 px-4 pb-12">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl font-orbitron font-bold bg-gradient-to-r from-accent-cyan to-accent-orange bg-clip-text text-transparent mb-4 text-center">
          Technical Specifications
        </h1>
        <p className="text-xl text-text-secondary text-center mb-12">
          Performance data and engineering excellence
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {carsData.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-darker/80 border-2 rounded-xl p-6 backdrop-blur-sm hover:shadow-xl transition-shadow"
              style={{ borderColor: car.accentColor, boxShadow: `0 0 20px ${car.accentColor}20` }}
            >
              <h3 className="text-2xl font-orbitron font-bold mb-2" style={{ color: car.accentColor }}>
                {car.name}
              </h3>
              <p className="text-text-secondary mb-4">{car.type}</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Top Speed</span>
                  <span className="font-bold" style={{ color: car.accentColor }}>{car.topSpeed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">0-100 km/h</span>
                  <span className="font-bold" style={{ color: car.accentColor }}>{car.acceleration}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Power</span>
                  <span className="font-bold" style={{ color: car.accentColor }}>{car.power}</span>
                </div>
              </div>

              {/* Animated Progress Bar */}
              <motion.div
                className="mt-4 h-2 bg-darker rounded-full overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: car.accentColor }}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-darker/80 border border-accent-cyan/30 rounded-xl p-6 backdrop-blur-sm overflow-x-auto"
        >
          <h2 className="text-3xl font-orbitron font-bold text-accent-cyan mb-6">
            Model Comparison
          </h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-accent-cyan/30">
                <th className="py-3 px-4 font-orbitron text-accent-cyan">Model</th>
                <th className="py-3 px-4 font-orbitron text-accent-cyan">Type</th>
                <th className="py-3 px-4 font-orbitron text-accent-cyan">Top Speed</th>
                <th className="py-3 px-4 font-orbitron text-accent-cyan">0-100 km/h</th>
                <th className="py-3 px-4 font-orbitron text-accent-cyan">Power</th>
              </tr>
            </thead>
            <tbody>
              {carsData.map((car, index) => (
                <motion.tr
                  key={car.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="border-b border-text-secondary/10 hover:bg-accent-cyan/5 transition-colors"
                >
                  <td className="py-3 px-4 font-bold" style={{ color: car.color }}>
                    {car.name}
                  </td>
                  <td className="py-3 px-4 text-text-secondary">{car.type}</td>
                  <td className="py-3 px-4 text-text-primary">{car.topSpeed}</td>
                  <td className="py-3 px-4 text-text-primary">{car.acceleration}</td>
                  <td className="py-3 px-4 text-text-primary">{car.power}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </motion.div>
    </div>
  );
}
