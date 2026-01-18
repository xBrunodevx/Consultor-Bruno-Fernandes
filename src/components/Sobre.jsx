import { motion } from 'framer-motion'

const Sobre = () => {
  const benefits = [
    'Análise personalizada de consumo',
    'Projeto sob medida para sua necessidade',
    'Instalação com profissionais certificados',
    'Monitoramento contínuo de geração',
  ]

  return (
    <section id="sobre" className="py-24 bg-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rosa-choque/10 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">
          
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-last md:order-first"
          >
            {/* Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-rosa-choque/30 to-transparent rounded-3xl blur-3xl" />
            
            {/* Floating Image */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <img 
                src="/images/hero/hero-image2.jpg" 
                alt="Catarinna's Energia Solar" 
                className="w-full max-w-md mx-auto drop-shadow-2xl rounded-2xl"
                style={{ filter: 'drop-shadow(0 0 40px rgba(230, 0, 126, 0.3))' }}
              />
            </motion.div>

            {/* Decorative Orbits */}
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
              <p className="text-sm text-white/60">Projetos entregues</p>
              <p className="text-2xl font-bold text-white">+500</p>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-rosa-choque font-medium text-sm uppercase tracking-wider">
              Sobre Nós
            </span>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              Transformando luz
              <br />
              <span className="text-gradient">em economia</span>
            </h2>

            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Somos referência em energia solar em Joinville e região. 
              Combinamos tecnologia de ponta com atendimento personalizado 
              para garantir a melhor solução para cada cliente.
            </p>

            <div className="space-y-4 mb-10">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-rosa-choque to-amarelo-solar rounded-full" />
                  <span className="text-white/80">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={() => document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-rosa-choque to-rosa-hover text-white font-semibold px-8 py-4 rounded-full btn-futuristic"
            >
              Falar com Especialista
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Sobre
