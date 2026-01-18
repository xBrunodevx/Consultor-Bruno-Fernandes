# ====================================
# Catarinna's Energia Solar - Backend
# ====================================

FROM python:3.11-slim

# Metadados
LABEL maintainer="Catarinna's Energia Solar"
LABEL description="API Backend for Lead Management"

# Variáveis de ambiente
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PORT=8000

# Diretório de trabalho
WORKDIR /app

# Copia requirements primeiro (para cache de camadas)
COPY requirements.txt .

# Instala dependências
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Copia o código da aplicação
COPY . .

# Expõe a porta
EXPOSE ${PORT}

# Comando para iniciar (usando gunicorn em produção)
CMD ["sh", "-c", "gunicorn main:app --workers 2 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:${PORT}"]
