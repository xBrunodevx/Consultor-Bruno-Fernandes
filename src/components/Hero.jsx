import { motion } from 'framer-motion'

const Hero = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen bg-dark hex-pattern overflow-hidden">
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-rosa-choque/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-amarelo-solar/20 rounded-full blur-[100px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 md:pt-32 pb-16 md:pb-20 min-h-screen flex items-center">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center w-full">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-3 glass px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-amarelo-solar rounded-full animate-pulse" />
              <span className="text-sm text-white/80">A maior de Joinville em energia solar</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6">
              Economize até
              <br />
              <span className="text-gradient text-glow-pink">95%</span> na sua
              <br />
              conta de luz
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-white/60 mb-10 max-w-md leading-relaxed">
              Consultoria especializada para transformar luz do sol em economia real para você e sua família.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                onClick={() => scrollTo('orcamento')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-rosa-choque to-rosa-hover text-white font-semibold text-lg px-8 py-4 rounded-full btn-futuristic animate-pulse-glow"
              >
                Simular Economia
              </motion.button>
              
              <motion.button
                onClick={() => scrollTo('sobre')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="glass text-white font-medium text-lg px-8 py-4 rounded-full hover:bg-white/10 transition-all"
              >
                Como funciona
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 mt-10 md:mt-16 pt-6 md:pt-8 border-t border-white/10">
              {[
                { value: '+500', label: 'Projetos' },
                { value: '10+', label: 'Anos' },
                { value: '5.0', label: 'Avaliação' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-white/40">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative">
              {/* Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-rosa-choque/30 to-transparent rounded-3xl blur-3xl" />
              
              {/* Floating Image */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10"
              >
                <img 
                  src="/images/hero/hero-image1.jpg" 
                  alt="Energia Solar" 
                  className="w-full max-w-md mx-auto drop-shadow-2xl rounded-2xl"
                  style={{ filter: 'drop-shadow(0 0 40px rgba(230, 0, 126, 0.3))' }}
                />
              </motion.div>

              {/* Decorative Orbit */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 pointer-events-none"
              >
                <div className="absolute top-4 right-10 w-3 h-3 bg-amarelo-solar rounded-full blur-[1px]" />
                <div className="absolute bottom-20 left-5 w-2 h-2 bg-rosa-choque rounded-full blur-[1px]" />
              </motion.div>

              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-5 z-20"
              >
                <p className="text-white font-semibold">Economia mensal</p>
                <p className="text-2xl font-bold text-amarelo-solar">R$ 850+</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
