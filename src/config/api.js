/**
 * Configuração da API
 * Em desenvolvimento: usa proxy local
 * Em produção: usa URL do Railway
 */

const API_URL = import.meta.env.VITE_API_URL || '';

export const api = {
  baseUrl: API_URL,
  
  /**
   * Faz requisição para a API
   */
  async fetch(endpoint, options = {}) {
    const url = `${API_URL}${endpoint}`;
    const response = await fetch(url, options);
    return response;
  },
  
  /**
   * Envia lead para a API
   */
  async createLead(formData) {
    return this.fetch('/api/lead', {
      method: 'POST',
      body: formData,
    });
  }
};

export default api;
