# 🚀 Guia de Deploy

## Arquitetura

```
┌─────────────────┐         ┌─────────────────┐
│     VERCEL      │ ──API── │    RAILWAY      │
│   (Frontend)    │         │   (Backend)     │
│   React/Vite    │         │   FastAPI       │
└─────────────────┘         └─────────────────┘
        │                           │
        └───────────┬───────────────┘
                    │
            ┌───────┴───────┐
            │ Google Cloud  │
            │ Sheets/Drive  │
            └───────────────┘
```

---

## 1️⃣ Deploy do Backend (Railway)

### Passo 1: Criar conta
1. Acesse [railway.app](https://railway.app)
2. Faça login com GitHub

### Passo 2: Criar novo projeto
1. Clique em **"New Project"**
2. Selecione **"Deploy from GitHub repo"**
3. Escolha o repositório do projeto
4. **IMPORTANTE**: Na configuração, defina:
   - **Root Directory**: `backend`

### Passo 3: Configurar variáveis de ambiente
No dashboard do Railway, vá em **Variables** e adicione:

```
ENVIRONMENT=production
DEBUG=false
CORS_ORIGINS=https://seu-site.vercel.app

# Google (veja backend/SETUP.md)
GOOGLE_CREDENTIALS_JSON={"type":"service_account",...}
GOOGLE_SPREADSHEET_ID=seu-id
GOOGLE_DRIVE_FOLDER_ID=seu-id

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=brunofernandesfeitosa1@gmail.com
SMTP_PASSWORD=sua-senha-de-app
EMAIL_FROM=brunofernandesfeitosa1@gmail.com
EMAIL_TO=brunofernandesfeitosa1@gmail.com
```

### Passo 4: Deploy
O Railway fará deploy automático. Anote a URL gerada (ex: `https://seu-app.railway.app`)

---

## 2️⃣ Deploy do Frontend (Vercel)

### Passo 1: Instalar Vercel CLI
```bash
npm install -g vercel
```

### Passo 2: Login
```bash
vercel login
```

### Passo 3: Deploy
Na pasta do projeto:
```bash
vercel
```

Responda as perguntas:
- **Set up and deploy?** Y
- **Which scope?** Seu usuário
- **Link to existing project?** N
- **Project name?** bruno-energia-solar
- **Directory?** ./
- **Override settings?** N

### Passo 4: Configurar variável de ambiente
No dashboard da Vercel (vercel.com):
1. Vá em **Settings** → **Environment Variables**
2. Adicione:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://seu-app.railway.app` (URL do Railway)

### Passo 5: Redeploy
```bash
vercel --prod
```

---

## 3️⃣ Configurar Domínio Personalizado (Opcional)

### Na Vercel:
1. Vá em **Settings** → **Domains**
2. Adicione seu domínio
3. Configure o DNS conforme instruções

### No Railway:
1. Vá em **Settings** → **Domains**
2. Adicione subdomínio `api.seudominio.com`

---

## ✅ Checklist Final

- [ ] Backend rodando no Railway
- [ ] Frontend rodando na Vercel
- [ ] Variável `VITE_API_URL` configurada na Vercel
- [ ] Variável `CORS_ORIGINS` no Railway aponta para URL da Vercel
- [ ] Google Sheets configurado
- [ ] Google Drive configurado
- [ ] Email funcionando

---

## 🔧 Comandos Úteis

```bash
# Deploy frontend
vercel --prod

# Ver logs do frontend
vercel logs

# Ver logs do Railway
railway logs
```

---

## 🆘 Problemas Comuns

### "CORS Error"
- Verifique se `CORS_ORIGINS` no Railway inclui a URL da Vercel

### "Failed to fetch"
- Verifique se `VITE_API_URL` está configurado corretamente
- Verifique se o backend está online: `https://seu-app.railway.app/api/health`

### "Google Sheets não funciona"
- Verifique se o JSON está em uma linha só
- Verifique se a planilha foi compartilhada com o email da conta de serviço
