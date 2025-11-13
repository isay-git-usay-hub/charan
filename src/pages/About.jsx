import { motion } from 'framer-motion';

export default function About() {
  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', url: '#' },
    { name: 'Instagram', icon: '📷', url: '#' },
    { name: 'YouTube', icon: '▶️', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-darker via-gray-900/10 to-darker pt-24 px-4 pb-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-orbitron font-bold bg-gradient-to-r from-accent-cyan to-accent-orange bg-clip-text text-transparent mb-4">
            About AutoVerse
          </h1>
          <p className="text-xl text-text-secondary">
            Redefining the future of automotive excellence
          </p>
        </motion.div>

        {/* Brand Story */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-darker/80 border border-accent-cyan/30 rounded-xl p-8 mb-12 backdrop-blur-sm"
        >
          <h2 className="text-3xl font-orbitron font-bold text-accent-cyan mb-6">
            Our Story
          </h2>
          <div className="space-y-4 text-text-primary/90 leading-relaxed">
            <p>
              AutoVerse was born from a vision to push the boundaries of automotive design and performance. 
              We believe that cars are more than just transportation—they're expressions of innovation, 
              passion, and the relentless pursuit of perfection.
            </p>
            <p>
              Our collection represents the pinnacle of engineering excellence, combining cutting-edge 
              electric powertrains with breathtaking aerodynamic designs. Each model is crafted to deliver 
              an unparalleled driving experience that connects man and machine in perfect harmony.
            </p>
            <p>
              From the streets to the track, AutoVerse vehicles are designed to dominate. We're not just 
              building cars—we're creating the future of mobility, one masterpiece at a time.
            </p>
          </div>
        </motion.div>

        {/* Design Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-darker/80 border border-accent-orange/30 rounded-xl p-8 mb-12 backdrop-blur-sm"
        >
          <h2 className="text-3xl font-orbitron font-bold text-accent-orange mb-6">
            Design Philosophy
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Performance', desc: 'Uncompromising speed and power' },
              { title: 'Innovation', desc: 'Cutting-edge technology' },
              { title: 'Sustainability', desc: 'Electric future, zero emissions' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-xl font-orbitron font-bold text-accent-cyan mb-2">
                  {item.title}
                </h3>
                <p className="text-text-secondary">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-darker/80 border border-accent-cyan/30 rounded-xl p-8 backdrop-blur-sm text-center"
        >
          <h2 className="text-3xl font-orbitron font-bold text-accent-cyan mb-6">
            Connect With Us
          </h2>
          <p className="text-text-secondary mb-8">
            Follow our journey and stay updated with the latest releases
          </p>

          <div className="flex justify-center space-x-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-16 h-16 bg-accent-cyan/10 border border-accent-cyan/30 rounded-full flex items-center justify-center text-3xl hover:bg-accent-cyan/20 transition-colors"
                title={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-8 text-text-secondary"
          >
            <p>Email: contact@autoverse.com</p>
            <p className="mt-2">© 2025 AutoVerse. All rights reserved.</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
