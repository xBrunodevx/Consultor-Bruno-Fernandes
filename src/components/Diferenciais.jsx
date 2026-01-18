import { motion } from 'framer-motion'

const Diferenciais = () => {
  const diferenciais = [
    {
      num: '01',
      titulo: 'Frota Própria',
      descricao: 'Logística ágil e eficiente para entrega e instalação sem atrasos.',
    },
    {
      num: '02',
      titulo: 'Estoque Próprio',
      descricao: 'Equipamentos de primeira linha com entrega imediata, sem espera.',
      destaque: true,
    },
    {
      num: '03',
      titulo: 'Engenharia Especializada',
      descricao: 'Projetos técnicos elaborados por engenheiros certificados.',
    },
    {
      num: '04',
      titulo: 'Pós-Venda Estruturado',
      descricao: 'Suporte contínuo e manutenção preventiva para seu sistema.',
    },
  ]

  return (
    <section id="diferenciais" className="py-24 bg-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amarelo-solar/10 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-rosa-choque font-medium text-sm uppercase tracking-wider">
            Por que nos escolher
          </span>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Nossos <span className="text-gradient">Diferenciais</span>
          </h2>
          
          <p className="text-white/60 text-lg">
            Experiência completa do primeiro contato até anos após a instalação
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {diferenciais.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative p-6 rounded-2xl border transition-all duration-300 ${
                item.destaque
                  ? 'bg-gradient-to-br from-rosa-choque to-rosa-dark border-rosa-choque/50'
                  : 'glass border-white/10 hover:border-rosa-choque/30'
              }`}
            >
              {/* Number */}
              <span className={`font-tech text-4xl font-bold mb-4 block ${
                item.destaque ? 'text-white/30' : 'text-white/10'
              }`}>
                {item.num}
              </span>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {item.titulo}
              </h3>
              
              <p className={`text-sm leading-relaxed ${
                item.destaque ? 'text-white/80' : 'text-white/50'
              }`}>
                {item.descricao}
              </p>

              {/* Gradient Line */}
              <div className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent ${
                item.destaque ? 'via-white/30' : 'via-rosa-choque/30'
              } to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
            </motion.div>
          ))}
        </div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-white/40 text-sm uppercase tracking-wider mb-6">
            Distribuidores autorizados
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {['WEG', 'Elgin', 'Canadian Solar', 'Growatt'].map((marca, i) => (
              <span 
                key={i} 
                className="text-white/20 font-semibold text-lg hover:text-white/40 transition-colors"
              >
                {marca}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Diferenciais
