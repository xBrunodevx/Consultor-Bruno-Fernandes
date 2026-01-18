# Backend - Catarinna's Energia Solar API

## Requisitos

- Python 3.8+
- pip

## Instalação

```bash
# Navegar até a pasta do backend
cd backend

# Criar ambiente virtual (recomendado)
python -m venv venv

# Ativar ambiente virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt
```

## Executar

```bash
# Desenvolvimento (com hot-reload)
python main.py

# Ou usando uvicorn diretamente
uvicorn main:app --reload --port 8000
```

## Endpoints

### Saúde da API
- `GET /` - Status da API
- `GET /api/health` - Health check

### Leads
- `POST /api/lead` - Criar novo lead (formulário)
- `GET /api/leads` - Listar todos os leads
- `DELETE /api/leads/{lead_id}` - Remover lead

## Documentação Interativa

Após iniciar o servidor, acesse:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
