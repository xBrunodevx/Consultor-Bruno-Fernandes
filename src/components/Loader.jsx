import { motion } from 'framer-motion'

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-dark flex flex-col items-center justify-center"
    >
      {/* Gradient Orbs */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-rosa-choque/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-amarelo-solar/10 rounded-full blur-[80px]" />

      {/* Logo Animada */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 relative z-10"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-rosa-choque to-rosa-dark rounded-2xl flex items-center justify-center glow-pink">
          <span className="text-white font-tech font-bold text-3xl">C</span>
        </div>
      </motion.div>

      {/* Texto */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-white font-tech font-semibold text-lg mb-8 relative z-10"
      >
        Catarinna's
      </motion.p>

      {/* Spinner minimalista */}
      <div className="relative z-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-2 border-white/10 border-t-rosa-choque rounded-full"
        />
      </div>

      {/* Barra de Progresso */}
      <div className="mt-8 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden relative z-10">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="h-full w-1/2 bg-gradient-to-r from-rosa-choque to-amarelo-solar"
        />
      </div>
    </motion.div>
  )
}

export default Loader
