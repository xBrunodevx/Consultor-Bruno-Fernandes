"""Script para iniciar o servidor de desenvolvimento."""
import os
import sys

# Muda para o diretório do backend
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# Adiciona o diretório ao path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import uvicorn

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
