# 🌞 Catarinna's Energia Solar

Landing page moderna e de alta conversão para captação de leads de energia solar.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?logo=fastapi)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-06B6D4?logo=tailwindcss)

---

## ✨ Funcionalidades

### Frontend
- 🎨 Design futurista com tema escuro
- 📱 100% responsivo (mobile-first)
- ⚡ Animações suaves com Framer Motion
- 📝 Formulário de captação de leads
- 📎 Upload de faturas de energia
- 💬 Botão flutuante do WhatsApp

### Backend
- 📊 Integração com Google Sheets (banco de dados)
- 📁 Upload de arquivos para Google Drive
- 📧 Notificações por email (SMTP)
- ✅ Validação de dados
- 🔒 Preparado para autenticação

---

## 🚀 Quick Start

### Requisitos
- Node.js 18+
### 1. Clone o Projeto
```bash
git clone https://github.com/seu-usuario/catarinas-energia-solar.git
cd catarinas-energia-solar
```

### 2. Frontend
```bash
npm install
npm run dev
```

### 3. Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
cp .env.example .env
python run.py
```

### 4. Acessar
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- Docs API: http://localhost:8000/docs

---

## 📁 Estrutura do Projeto

```
catarinas-energia-solar/
├── src/                      # Código fonte React
│   ├── components/           # Componentes React
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/images/            # Imagens do site
├── backend/                  # API Python
│   ├── config/settings.py    # Configurações
│   ├── models/lead.py        # Modelos de dados
│   ├── services/             # Google Sheets, Drive, Email
│   ├── routers/leads.py      # Endpoints API
│   ├── main.py               # Entry point
│   └── SETUP.md              # Guia de configuração
├── docker-compose.yml
└── README.md
```

---

## ⚙️ Configuração

Copie `backend/.env.example` para `backend/.env` e configure:

| Variável | Descrição |
|----------|-----------|
| `GOOGLE_CREDENTIALS_JSON` | JSON das credenciais do Google |
| `GOOGLE_SPREADSHEET_ID` | ID da planilha de leads |
| `GOOGLE_DRIVE_FOLDER_ID` | ID da pasta para uploads |
| `SMTP_USER` | Email Gmail |
| `SMTP_PASSWORD` | Senha de app do Gmail |
| `EMAIL_TO` | Email para notificações |

👉 Veja [backend/SETUP.md](backend/SETUP.md) para instruções detalhadas.

---

## 🎨 Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Rosa Choque | `#E6007E` | CTAs, destaques |
| Amarelo Solar | `#FFD700` | Acentos, ícones |
| Dark | `#0D0D0D` | Background principal |

---

## 📱 API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `POST` | `/api/lead` | Criar novo lead |
| `GET` | `/api/leads` | Listar leads |
| `PATCH` | `/api/leads/{id}/status` | Atualizar status |
| `GET` | `/api/health` | Health check |

---

## 🚀 Deploy

### Docker
```bash
docker-compose up -d
```

### Vercel
```bash
vercel deploy
```

---

## 📄 Licença

© 2026 Catarinna's Energia Solar. Todos os direitos reservados.
