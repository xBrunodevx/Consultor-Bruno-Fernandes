import { motion } from 'framer-motion'

const Localizacao = () => {
  const endereco = "R. Pte. Serrada, 1065 - Comasa, Joinville - SC, 89228-271"
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`

  const contactInfo = [
    {
      label: 'Endereço',
      value: 'R. Pte. Serrada, 1065',
      subvalue: 'Comasa, Joinville - SC',
    },
    {
      label: 'Horário',
      value: 'Seg - Sex: 08h às 18h',
      subvalue: 'Sábado: 08h às 12h',
    },
    {
      label: 'Telefone',
      value: '(47) 8913-7640',
      subvalue: 'WhatsApp disponível',
    },
    {
      label: 'E-mail',
      value: 'brunofernandesfeitosa1@gmail.com',
      subvalue: 'Resposta em até 24h',
    },
  ]

  return (
    <section id="localizacao" className="py-24 bg-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-rosa-choque/10 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <span className="text-rosa-choque font-medium text-sm uppercase tracking-wider">
            Venha nos conhecer
          </span>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Nossa <span className="text-gradient">Localização</span>
          </h2>
          
          <p className="text-white/60 text-lg">
            Estamos em Joinville, prontos para atender você com a melhor solução em energia solar.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-5 gap-6 md:gap-8">
          {/* Contact Cards - 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 grid sm:grid-cols-2 md:grid-cols-1 gap-3 md:gap-4"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-rosa-choque/20 transition-colors"
              >
                <p className="text-xs text-rosa-choque uppercase tracking-wider mb-2">{item.label}</p>
                <p className="font-medium text-white">{item.value}</p>
                <p className="text-sm text-white/50">{item.subvalue}</p>
              </motion.div>
            ))}

            {/* CTA Button */}
            <motion.a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-rosa-choque to-rosa-hover text-white rounded-2xl p-6 flex items-center justify-between group btn-futuristic"
            >
              <div>
                <p className="font-semibold text-lg">Como chegar</p>
                <p className="text-sm text-white/70">Abrir no Google Maps</p>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </div>
            </motion.a>
          </motion.div>

          {/* Map - 3 columns */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-3 rounded-3xl overflow-hidden border border-white/10 min-h-[300px] md:min-h-[400px] lg:min-h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.5!2d-48.8457!3d-26.3012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDE4JzA0LjQiUyA0OMKwNTAnNDQuNCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px', filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Catarinna's Energia Solar"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Localizacao
