# 🌞 Catarinna's Energia Solar - Guia de Configuração

Este documento explica como configurar as integrações do sistema de leads.

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Google Cloud Setup](#google-cloud-setup)
3. [Google Sheets](#google-sheets)
4. [Google Drive](#google-drive)
5. [Email (Gmail)](#email-gmail)
6. [Deploy](#deploy)

---

## 🎯 Visão Geral

O sistema possui três integrações principais:

| Serviço | Função | Obrigatório |
|---------|--------|-------------|
| **Google Sheets** | Armazena todos os leads em uma planilha | ✅ Sim |
| **Google Drive** | Salva as faturas de energia enviadas | ⚠️ Recomendado |
| **Email (SMTP)** | Envia notificação quando chega um novo lead | ⚠️ Recomendado |

---

## 🔧 Google Cloud Setup

### 1. Criar Projeto

1. Acesse [Google Cloud Console](https://console.cloud.google.com)
2. Clique em **"Selecionar projeto"** → **"Novo projeto"**
3. Nome: `catarinas-energia-solar`
4. Clique em **"Criar"**

### 2. Ativar APIs

No menu lateral, vá em **"APIs e Serviços"** → **"Biblioteca"**:

1. Busque e ative: **Google Sheets API**
2. Busque e ative: **Google Drive API**

### 3. Criar Conta de Serviço

1. Vá em **"APIs e Serviços"** → **"Credenciais"**
2. Clique em **"Criar credenciais"** → **"Conta de serviço"**
3. Preencha:
   - Nome: `leads-api`
   - ID: `leads-api`
4. Clique em **"Criar e continuar"**
5. Papel: **Editor** (ou crie papel personalizado)
6. Clique em **"Concluído"**

### 4. Gerar Chave JSON

1. Na lista de contas de serviço, clique na que você criou
2. Vá na aba **"Chaves"**
3. Clique em **"Adicionar chave"** → **"Criar nova chave"**
4. Tipo: **JSON**
5. Salve o arquivo baixado com segurança!

### 5. Configurar no .env

Abra o arquivo JSON baixado e copie **TODO o conteúdo** para a variável:

```env
GOOGLE_CREDENTIALS_JSON={"type":"service_account","project_id":"...","private_key":"..."}
```

> ⚠️ **Importante**: O JSON deve estar em uma única linha, sem quebras.

---

## 📊 Google Sheets

### 1. Criar Planilha

1. Acesse [Google Sheets](https://sheets.google.com)
2. Crie uma nova planilha
3. Nomeie: `Leads - Catarinna's Energia Solar`

### 2. Compartilhar com a Conta de Serviço

1. Clique em **"Compartilhar"**
2. Adicione o email da conta de serviço (encontre no arquivo JSON, campo `client_email`)
3. Permissão: **Editor**

### 3. Copiar ID da Planilha

Na URL da planilha:
```
https://docs.google.com/spreadsheets/d/ESTE_É_O_ID/edit
```

Copie o ID para o .env:
```env
GOOGLE_SPREADSHEET_ID=1AbCdEfGhIjKlMnOpQrStUvWxYz
```

### 4. Estrutura Automática

O sistema criará automaticamente a aba **"Leads"** com as colunas:

| Coluna | Descrição |
|--------|-----------|
| ID | Identificador único |
| Nome | Nome do cliente |
| WhatsApp | Número de contato |
| Valor da Conta | Texto original |
| Valor (R$) | Valor numérico |
| Arquivo | Link para o Drive |
| Status | novo/contatado/negociando/convertido/perdido |
| Data de Criação | Quando foi cadastrado |
| Data de Atualização | Última alteração |
| Notas | Observações internas |

---

## 📁 Google Drive

### 1. Criar Pasta

1. Acesse [Google Drive](https://drive.google.com)
2. Crie uma pasta: `Faturas - Leads`

### 2. Compartilhar com a Conta de Serviço

1. Clique com botão direito na pasta → **"Compartilhar"**
2. Adicione o email da conta de serviço
3. Permissão: **Editor**

### 3. Copiar ID da Pasta

Na URL da pasta:
```
https://drive.google.com/drive/folders/ESTE_É_O_ID
```

Copie o ID para o .env:
```env
GOOGLE_DRIVE_FOLDER_ID=1AbCdEfGhIjKlMnOpQrStUvWxYz
```

---

## 📧 Email (Gmail)

### 1. Ativar Verificação em Duas Etapas

1. Acesse [Segurança da Conta Google](https://myaccount.google.com/security)
2. Ative a **"Verificação em duas etapas"**

### 2. Criar Senha de App

1. Acesse [Senhas de App](https://myaccount.google.com/apppasswords)
2. Selecione app: **Email**
3. Selecione dispositivo: **Outro** → Digite: `Leads API`
4. Clique em **"Gerar"**
5. Copie a senha de 16 caracteres

### 3. Configurar no .env

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu-email@gmail.com
SMTP_PASSWORD=abcd efgh ijkl mnop
EMAIL_FROM=seu-email@gmail.com
EMAIL_TO=email-para-receber-notificacoes@gmail.com
```

---

## 🚀 Deploy

### Opção 1: Railway (Recomendado para Backend)

1. Acesse [railway.app](https://railway.app)
2. Conecte seu repositório GitHub
3. Configure as variáveis de ambiente
4. Deploy automático!

### Opção 2: Vercel (Frontend + Backend)

1. Acesse [vercel.com](https://vercel.com)
2. Importe o repositório
3. O `vercel.json` já está configurado
4. Configure as variáveis de ambiente no dashboard

### Opção 3: Docker

```bash
# Desenvolvimento
docker-compose up -d

# Produção
docker-compose -f docker-compose.prod.yml up -d
```

### Variáveis de Ambiente em Produção

Configure estas variáveis no seu provedor de hospedagem:

```
ENVIRONMENT=production
DEBUG=false
CORS_ORIGINS=https://seu-dominio.com
GOOGLE_CREDENTIALS_JSON=<json_completo>
GOOGLE_SPREADSHEET_ID=<id_planilha>
GOOGLE_DRIVE_FOLDER_ID=<id_pasta>
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=<email>
SMTP_PASSWORD=<senha_de_app>
EMAIL_FROM=<email>
EMAIL_TO=<email_notificacao>
```

---

## ✅ Verificação

Após configurar, acesse:

```
GET /api/health
```

Resposta esperada:
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "environment": "production",
  "integrations": {
    "google_sheets": true,
    "google_drive": true,
    "email": true
  }
}
```

---

## 🆘 Troubleshooting

### "Google credentials não configuradas"
- Verifique se o JSON está em uma única linha
- Verifique se não há aspas extras escapadas

### "Erro de autenticação SMTP"
- Use a senha de app, não a senha normal
- Verifique se a verificação em duas etapas está ativa

### "Arquivo não foi salvo"
- Verifique se a pasta do Drive foi compartilhada
- Verifique se o email da conta de serviço tem acesso

---

## 📞 Suporte

Em caso de dúvidas, entre em contato com o desenvolvedor.
