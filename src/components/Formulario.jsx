import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useDropzone } from 'react-dropzone'

const Formulario = () => {
  const [arquivo, setArquivo] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setArquivo(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.jpeg', '.jpg', '.png'],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  })

  const removerArquivo = () => setArquivo(null)

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const formData = new FormData()
      formData.append('nome', data.nome)
      formData.append('whatsapp', data.whatsapp)
      formData.append('consumo', data.consumo)
      if (arquivo) formData.append('conta_luz', arquivo)

      // URL da API: em produção usa variável de ambiente, em dev usa proxy
      const apiUrl = import.meta.env.VITE_API_URL || ''
      const response = await fetch(`${apiUrl}/api/lead`, {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()
        setArquivo(null)
        setTimeout(() => setSubmitStatus(null), 5000)
      } else {
        throw new Error('Erro ao enviar')
      }
    } catch (error) {
      console.error('Erro:', error)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus(null), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatarWhatsApp = (value) => {
    const numero = value.replace(/\D/g, '')
    if (numero.length <= 2) return `(${numero}`
    if (numero.length <= 7) return `(${numero.slice(0, 2)}) ${numero.slice(2)}`
    if (numero.length <= 11) return `(${numero.slice(0, 2)}) ${numero.slice(2, 7)}-${numero.slice(7)}`
    return `(${numero.slice(0, 2)}) ${numero.slice(2, 7)}-${numero.slice(7, 11)}`
  }

  const formatarMoeda = (value) => {
    const numero = value.replace(/\D/g, '')
    const valorFormatado = (parseInt(numero) / 100).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })
    return numero ? valorFormatado : ''
  }

  return (
    <section id="orcamento" className="py-24 bg-dark-lighter relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rosa-choque/5 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-start">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:sticky md:top-28 lg:top-32"
          >
            <span className="text-rosa-choque font-medium text-sm uppercase tracking-wider">
              Orçamento Gratuito
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              Solicite sua
              <br />
              <span className="text-gradient">proposta</span>
            </h2>

            <p className="text-white/60 text-lg mb-10 leading-relaxed">
              Preencha os dados e receba uma proposta personalizada. 
              Nossa equipe entrará em contato via WhatsApp.
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                'Análise gratuita da sua conta',
                'Simulação de economia real',
                'Proposta sem compromisso',
                'Resposta em até 2 horas',
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-rosa-choque to-amarelo-solar rounded-full" />
                  <span className="text-white/70">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Decorative element */}
            <div className="hidden md:block mt-10 lg:mt-16">
              <div className="glass rounded-2xl p-4 md:p-6 max-w-xs">
                <p className="text-white/60 text-sm mb-2">Economia média mensal</p>
                <p className="text-3xl font-bold text-white">R$ 850+</p>
                <div className="mt-4 h-1 w-full bg-dark rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '95%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-rosa-choque to-amarelo-solar rounded-full"
                  />
                </div>
                <p className="text-amarelo-solar text-sm mt-2">95% de economia</p>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass rounded-3xl p-8 md:p-10 border border-white/10"
            >
              {/* Nome */}
              <div className="mb-6">
                <label htmlFor="nome" className="block text-sm font-medium text-white/80 mb-2">
                  Nome completo
                </label>
                <input
                  type="text"
                  id="nome"
                  placeholder="Digite seu nome"
                  className={`w-full bg-dark/50 border ${
                    errors.nome ? 'border-red-500' : 'border-white/10'
                  } rounded-xl px-4 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-rosa-choque/50 transition-colors`}
                  {...register('nome', {
                    required: 'Nome é obrigatório',
                    minLength: { value: 3, message: 'Mínimo 3 caracteres' },
                  })}
                />
                {errors.nome && (
                  <p className="text-red-400 text-sm mt-2">{errors.nome.message}</p>
                )}
              </div>

              {/* WhatsApp */}
              <div className="mb-6">
                <label htmlFor="whatsapp" className="block text-sm font-medium text-white/80 mb-2">
                  WhatsApp
                </label>
                <input
                  type="tel"
                  id="whatsapp"
                  placeholder="(47) 99999-9999"
                  className={`w-full bg-dark/50 border ${
                    errors.whatsapp ? 'border-red-500' : 'border-white/10'
                  } rounded-xl px-4 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-rosa-choque/50 transition-colors`}
                  {...register('whatsapp', {
                    required: 'WhatsApp é obrigatório',
                    pattern: {
                      value: /^\(\d{2}\) \d{5}-\d{4}$/,
                      message: 'Formato: (XX) XXXXX-XXXX',
                    },
                    onChange: (e) => {
                      e.target.value = formatarWhatsApp(e.target.value)
                    },
                  })}
                />
                {errors.whatsapp && (
                  <p className="text-red-400 text-sm mt-2">{errors.whatsapp.message}</p>
                )}
              </div>

              {/* Consumo */}
              <div className="mb-6">
                <label htmlFor="consumo" className="block text-sm font-medium text-white/80 mb-2">
                  Valor médio da conta
                </label>
                <input
                  type="text"
                  id="consumo"
                  placeholder="R$ 500,00"
                  className={`w-full bg-dark/50 border ${
                    errors.consumo ? 'border-red-500' : 'border-white/10'
                  } rounded-xl px-4 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-rosa-choque/50 transition-colors`}
                  {...register('consumo', {
                    required: 'Informe o valor da conta',
                    onChange: (e) => {
                      e.target.value = formatarMoeda(e.target.value)
                    },
                  })}
                />
                {errors.consumo && (
                  <p className="text-red-400 text-sm mt-2">{errors.consumo.message}</p>
                )}
              </div>

              {/* Upload */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Anexar conta de luz <span className="text-white/40">(opcional)</span>
                </label>
                
                {!arquivo ? (
                  <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
                      isDragActive
                        ? 'border-rosa-choque bg-rosa-choque/10'
                        : 'border-white/10 hover:border-rosa-choque/30 hover:bg-white/5'
                    }`}
                  >
                    <input {...getInputProps()} />
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-white/5 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <p className="text-white/50 text-sm">
                      {isDragActive ? 'Solte o arquivo aqui...' : 'Arraste ou clique para enviar'}
                    </p>
                    <p className="text-xs text-white/30 mt-1">PDF ou imagem (máx. 10MB)</p>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-between p-4 bg-green-500/10 border border-green-500/20 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white truncate max-w-[180px]">
                          {arquivo.name}
                        </p>
                        <p className="text-xs text-white/50">
                          {(arquivo.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={removerArquivo} 
                      className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Status */}
              <AnimatePresence>
                {submitStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                      submitStatus === 'success'
                        ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                        : 'bg-red-500/10 border border-red-500/20 text-red-400'
                    }`}
                  >
                    {submitStatus === 'success' ? (
                      <span>✓ Enviado com sucesso! Entraremos em contato em breve.</span>
                    ) : (
                      <span>Erro ao enviar. Tente novamente.</span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-white/10 cursor-not-allowed text-white/30'
                    : 'bg-gradient-to-r from-rosa-choque to-rosa-hover text-white btn-futuristic'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white/80 rounded-full animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <span>Solicitar Orçamento</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </>
                )}
              </motion.button>

              <p className="text-center text-xs text-white/30 mt-4">
                🔒 Seus dados estão protegidos e não serão compartilhados.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Formulario
