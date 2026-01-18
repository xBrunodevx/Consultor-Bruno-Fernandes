"""
Catarinna's Energia Solar - API
================================
Entry point da aplicação FastAPI.

Estrutura:
- config/     -> Configurações e variáveis de ambiente
- models/     -> Modelos Pydantic para validação
- services/   -> Integrações externas (Google, Email)
- routers/    -> Endpoints da API
"""
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config.settings import get_settings
from routers.leads import router as leads_router
from services.google_sheets_service import get_sheets_service

# ================================
# Configuração de Logging
# ================================
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S"
)
logger = logging.getLogger(__name__)


# ================================
# Lifecycle Events
# ================================
@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Gerencia o ciclo de vida da aplicação.
    - Startup: Inicializa serviços
    - Shutdown: Limpa recursos
    """
    # Startup
    logger.info("🚀 Iniciando API...")
    settings = get_settings()
    
    # Log das configurações (sem dados sensíveis)
    logger.info(f"📌 Ambiente: {settings.environment}")
    logger.info(f"📌 Google Sheets: {'✓' if settings.is_google_configured else '✗'}")
    logger.info(f"📌 Google Drive: {'✓' if settings.is_drive_configured else '✗'}")
    logger.info(f"📌 Email: {'✓' if settings.is_email_configured else '✗'}")
    
    # Inicializa Google Sheets (cria cabeçalhos se necessário)
    if settings.is_google_configured:
        sheets_service = get_sheets_service()
        await sheets_service.initialize_sheet()
    
    logger.info("✅ API pronta para receber requisições")
    
    yield
    
    # Shutdown
    logger.info("👋 Encerrando API...")


# ================================
# Aplicação FastAPI
# ================================
settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="""
    API para gerenciamento de leads do site da Catarinna's Energia Solar.
    
    ## Funcionalidades
    
    * **Leads** - Criação e gerenciamento de leads
    * **Upload** - Envio de faturas de energia para Google Drive
    * **Notificações** - Email automático para novos leads
    
    ## Integrações
    
    * Google Sheets - Armazenamento de dados
    * Google Drive - Armazenamento de arquivos
    * Email SMTP - Notificações
    """,
    lifespan=lifespan,
    docs_url="/docs" if settings.debug else None,
    redoc_url="/redoc" if settings.debug else None,
)


# ================================
# Middlewares
# ================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ================================
# Routers
# ================================
app.include_router(leads_router)


# ================================
# Root Endpoint
# ================================
@app.get("/")
async def root():
    """Endpoint raiz com informações básicas"""
    return {
        "app": settings.app_name,
        "version": settings.app_version,
        "status": "online",
        "docs": "/docs" if settings.debug else "Disabled in production"
    }


# ================================
# Para rodar localmente
# ================================
if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.debug
    )
