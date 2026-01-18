import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-dark-lighter border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Logo e Descrição */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div>
                <h3 className="font-tech font-bold text-xl text-white">Consultor Bruno Fernandes</h3>
                <p className="text-white/40 text-sm">Energia Solar</p>
              </div>
            </div>
            <p className="text-white/50 mb-8 max-w-md leading-relaxed">
              A maior empresa de energia solar de Joinville. Transformamos luz do sol 
              em economia real há mais de 10 anos.
            </p>
            
            {/* Selos */}
            <div className="flex flex-wrap gap-3">
              {['WEG', 'Elgin', 'Canadian Solar'].map((marca, i) => (
                <span
                  key={i}
                  className="text-white/30 text-xs px-3 py-1.5 border border-white/10 rounded-full"
                >
                  {marca}
                </span>
              ))}
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-semibold text-white mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {[
                { label: 'Início', id: 'hero' },
                { label: 'Sobre', id: 'sobre' },
                { label: 'Diferenciais', id: 'diferenciais' },
                { label: 'Orçamento', id: 'orcamento' },
                { label: 'Localização', id: 'localizacao' },
              ].map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => link.id === 'hero' ? scrollToTop() : scrollTo(link.id)}
                    className="text-white/50 hover:text-rosa-choque transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold text-white mb-6">Contato</h4>
            <ul className="space-y-3 text-white/50">
              <li>
                <a href="tel:+5547989137640" className="hover:text-rosa-choque transition-colors">
                  (47) 8913-7640
                </a>
              </li>
              <li>
                <a href="mailto:brunofernandesfeitosa1@gmail.com" className="hover:text-rosa-choque transition-colors text-sm">
                  brunofernandesfeitosa1@gmail.com
                </a>
              </li>
              <li className="text-sm leading-relaxed">
                R. Pte. Serrada, 1065<br />
                Comasa, Joinville - SC
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <motion.a
                href="https://www.linkedin.com/in/consultor-brunofernandes/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white/50 hover:text-rosa-choque hover:border-rosa-choque/30 border border-transparent transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </motion.a>
              <motion.a
                href="https://www.instagram.com/consultor.brunofernandes/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white/50 hover:text-rosa-choque hover:border-rosa-choque/30 border border-transparent transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              © {currentYear} Consultor Bruno Fernandes - Energia Solar. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-white/30">
              <a href="#" className="hover:text-rosa-choque transition-colors">
                Privacidade
              </a>
              <a href="#" className="hover:text-rosa-choque transition-colors">
                Termos
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
