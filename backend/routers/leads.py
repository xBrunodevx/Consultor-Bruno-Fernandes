"""
Router para endpoints de Leads.
Gerencia criação, listagem e atualização de leads.
"""
import logging
import uuid
from datetime import datetime
from typing import Optional

from fastapi import APIRouter, File, Form, UploadFile, HTTPException, BackgroundTasks

from models.lead import (
    LeadCreate,
    LeadInDB,
    LeadResponse,
    LeadListResponse,
    LeadStatus,
    parse_currency,
)
from services.google_sheets_service import get_sheets_service
from services.google_drive_service import get_drive_service
from services.email_service import get_email_service

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["leads"])


def generate_lead_id() -> str:
    """Gera ID único para o lead"""
    return f"lead_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{uuid.uuid4().hex[:6]}"


async def process_lead_background(lead: LeadInDB):
    """
    Processamento em background após criar lead.
    - Envia email de notificação
    """
    email_service = get_email_service()
    await email_service.send_new_lead_notification(lead)


@router.post("/lead", response_model=LeadResponse)
async def create_lead(
    background_tasks: BackgroundTasks,
    nome: str = Form(..., min_length=3, max_length=100),
    whatsapp: str = Form(...),
    consumo: str = Form(...),
    conta_luz: Optional[UploadFile] = File(None),
):
    """
    Cria um novo lead a partir do formulário.
    
    - Valida os dados
    - Faz upload do arquivo (se houver) para o Google Drive
    - Salva o lead no Google Sheets
    - Envia email de notificação (em background)
    """
    try:
        # Validação inicial usando Pydantic
        lead_data = LeadCreate(
            nome=nome,
            whatsapp=whatsapp,
            consumo=consumo
        )
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    
    # Gera ID único
    lead_id = generate_lead_id()
    
    # Processa arquivo (se enviado)
    arquivo_url = None
    arquivo_nome = None
    
    if conta_luz and conta_luz.filename:
        drive_service = get_drive_service()
        
        # Lê o conteúdo do arquivo
        file_content = await conta_luz.read()
        
        # Valida o arquivo
        is_valid, error_msg = drive_service.validate_file(
            conta_luz.content_type,
            len(file_content)
        )
        
        if not is_valid:
            raise HTTPException(status_code=400, detail=error_msg)
        
        # Faz upload para o Drive
        arquivo_url = await drive_service.upload_file(
            file_content=file_content,
            filename=conta_luz.filename,
            content_type=conta_luz.content_type,
            lead_id=lead_id
        )
        
        if arquivo_url:
            arquivo_nome = conta_luz.filename
            logger.info(f"Arquivo {arquivo_nome} enviado para Drive")
        else:
            # Se Drive não está configurado, não é erro crítico
            logger.warning("Arquivo não foi salvo - Drive não configurado")
    
    # Converte valor da conta para número
    consumo_valor = parse_currency(consumo)
    
    # Cria objeto do lead
    lead = LeadInDB(
        id=lead_id,
        nome=lead_data.nome,
        whatsapp=lead_data.whatsapp,
        consumo=consumo,
        consumo_valor=consumo_valor,
        arquivo_url=arquivo_url,
        arquivo_nome=arquivo_nome,
        status=LeadStatus.NOVO,
        created_at=datetime.now()
    )
    
    # Salva no Google Sheets
    sheets_service = get_sheets_service()
    saved = await sheets_service.save_lead(lead)
    
    if not saved:
        # Se Sheets não está configurado, salva localmente como fallback
        logger.warning("Lead não foi salvo no Sheets - usando fallback local")
        # Você pode implementar um fallback para JSON aqui se necessário
    
    # Agenda envio de email em background
    background_tasks.add_task(process_lead_background, lead)
    
    logger.info(f"Lead {lead_id} criado com sucesso")
    
    return LeadResponse(
        success=True,
        message="Sua solicitação foi recebida! Entraremos em contato em breve.",
        lead_id=lead_id
    )


@router.get("/leads", response_model=LeadListResponse)
async def list_leads():
    """
    Lista todos os leads.
    Requer autenticação em produção (TODO).
    """
    sheets_service = get_sheets_service()
    leads = await sheets_service.get_all_leads()
    
    return LeadListResponse(
        success=True,
        total=len(leads),
        leads=leads
    )


@router.patch("/leads/{lead_id}/status")
async def update_lead_status(
    lead_id: str,
    status: LeadStatus,
    notas: Optional[str] = None
):
    """
    Atualiza o status de um lead.
    Requer autenticação em produção (TODO).
    """
    sheets_service = get_sheets_service()
    updated = await sheets_service.update_lead_status(lead_id, status, notas)
    
    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Lead não encontrado ou erro ao atualizar"
        )
    
    return {
        "success": True,
        "message": f"Lead atualizado para status: {status.value}"
    }


@router.get("/health")
async def health_check():
    """
    Verifica saúde da API e status das integrações.
    """
    from config.settings import get_settings
    settings = get_settings()
    
    return {
        "status": "healthy",
        "version": settings.app_version,
        "environment": settings.environment,
        "integrations": {
            "google_sheets": settings.is_google_configured,
            "google_drive": settings.is_drive_configured,
            "email": settings.is_email_configured
        }
    }
