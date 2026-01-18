"""
Serviço de integração com Google Sheets.
Responsável por salvar e buscar leads na planilha.
"""
import json
import logging
from datetime import datetime
from typing import Optional

from google.oauth2 import service_account
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

from config.settings import get_settings
from models.lead import LeadInDB, LeadStatus, parse_currency

logger = logging.getLogger(__name__)


class GoogleSheetsService:
    """Serviço para operações com Google Sheets"""
    
    # Escopo necessário para leitura/escrita
    SCOPES = ["https://www.googleapis.com/auth/spreadsheets"]
    
    # Nome da aba principal
    SHEET_NAME = "Leads"
    
    # Colunas da planilha (ordem importa!)
    COLUMNS = [
        "ID",
        "Nome",
        "WhatsApp",
        "Valor da Conta",
        "Valor (R$)",
        "Arquivo",
        "Status",
        "Data de Criação",
        "Data de Atualização",
        "Notas"
    ]
    
    def __init__(self):
        self.settings = get_settings()
        self._service = None
        self._initialized = False
    
    def _get_credentials(self) -> Optional[service_account.Credentials]:
        """Carrega credenciais do JSON"""
        if not self.settings.google_credentials_json:
            logger.warning("Google credentials não configuradas")
            return None
        
        try:
            creds_dict = json.loads(self.settings.google_credentials_json)
            return service_account.Credentials.from_service_account_info(
                creds_dict, 
                scopes=self.SCOPES
            )
        except json.JSONDecodeError as e:
            logger.error(f"Erro ao parsear credenciais Google: {e}")
            return None
        except Exception as e:
            logger.error(f"Erro ao carregar credenciais: {e}")
            return None
    
    def _get_service(self):
        """Retorna instância do serviço Sheets (lazy loading)"""
        if self._service is None:
            credentials = self._get_credentials()
            if credentials:
                self._service = build("sheets", "v4", credentials=credentials)
        return self._service
    
    async def initialize_sheet(self) -> bool:
        """
        Inicializa a planilha com cabeçalhos se necessário.
        Chame isso uma vez na inicialização da aplicação.
        """
        if not self.settings.is_google_configured:
            logger.info("Google Sheets não configurado - usando fallback local")
            return False
        
        service = self._get_service()
        if not service:
            return False
        
        try:
            # Verifica se a aba existe
            sheet_metadata = service.spreadsheets().get(
                spreadsheetId=self.settings.google_spreadsheet_id
            ).execute()
            
            sheets = sheet_metadata.get("sheets", [])
            sheet_exists = any(
                s.get("properties", {}).get("title") == self.SHEET_NAME 
                for s in sheets
            )
            
            if not sheet_exists:
                # Cria a aba
                service.spreadsheets().batchUpdate(
                    spreadsheetId=self.settings.google_spreadsheet_id,
                    body={
                        "requests": [{
                            "addSheet": {
                                "properties": {"title": self.SHEET_NAME}
                            }
                        }]
                    }
                ).execute()
                logger.info(f"Aba '{self.SHEET_NAME}' criada")
            
            # Verifica se tem cabeçalhos
            result = service.spreadsheets().values().get(
                spreadsheetId=self.settings.google_spreadsheet_id,
                range=f"{self.SHEET_NAME}!A1:J1"
            ).execute()
            
            values = result.get("values", [])
            
            if not values or values[0] != self.COLUMNS:
                # Adiciona cabeçalhos
                service.spreadsheets().values().update(
                    spreadsheetId=self.settings.google_spreadsheet_id,
                    range=f"{self.SHEET_NAME}!A1:J1",
                    valueInputOption="RAW",
                    body={"values": [self.COLUMNS]}
                ).execute()
                logger.info("Cabeçalhos adicionados à planilha")
            
            self._initialized = True
            logger.info("Google Sheets inicializado com sucesso")
            return True
            
        except HttpError as e:
            logger.error(f"Erro HTTP ao inicializar planilha: {e}")
            return False
        except Exception as e:
            logger.error(f"Erro ao inicializar planilha: {e}")
            return False
    
    async def save_lead(self, lead: LeadInDB) -> bool:
        """
        Salva um novo lead na planilha.
        Retorna True se salvou com sucesso.
        """
        if not self.settings.is_google_configured:
            logger.warning("Google Sheets não configurado")
            return False
        
        service = self._get_service()
        if not service:
            return False
        
        try:
            # Prepara os dados na ordem das colunas
            row = [
                lead.id,
                lead.nome,
                lead.whatsapp,
                lead.consumo,
                lead.consumo_valor,
                lead.arquivo_url or "",
                lead.status.value,
                lead.created_at.strftime("%d/%m/%Y %H:%M"),
                "",  # updated_at vazio inicialmente
                lead.notas or ""
            ]
            
            # Adiciona nova linha
            service.spreadsheets().values().append(
                spreadsheetId=self.settings.google_spreadsheet_id,
                range=f"{self.SHEET_NAME}!A:J",
                valueInputOption="USER_ENTERED",
                insertDataOption="INSERT_ROWS",
                body={"values": [row]}
            ).execute()
            
            logger.info(f"Lead {lead.id} salvo no Google Sheets")
            return True
            
        except HttpError as e:
            logger.error(f"Erro HTTP ao salvar lead: {e}")
            return False
        except Exception as e:
            logger.error(f"Erro ao salvar lead: {e}")
            return False
    
    async def get_all_leads(self) -> list[LeadInDB]:
        """Busca todos os leads da planilha"""
        if not self.settings.is_google_configured:
            return []
        
        service = self._get_service()
        if not service:
            return []
        
        try:
            result = service.spreadsheets().values().get(
                spreadsheetId=self.settings.google_spreadsheet_id,
                range=f"{self.SHEET_NAME}!A2:J"  # Pula cabeçalho
            ).execute()
            
            values = result.get("values", [])
            leads = []
            
            for row in values:
                # Garante que a linha tem todas as colunas
                while len(row) < 10:
                    row.append("")
                
                try:
                    lead = LeadInDB(
                        id=row[0],
                        nome=row[1],
                        whatsapp=row[2],
                        consumo=row[3],
                        consumo_valor=float(row[4]) if row[4] else 0.0,
                        arquivo_url=row[5] or None,
                        arquivo_nome=None,  # Não armazenamos o nome na planilha
                        status=LeadStatus(row[6]) if row[6] else LeadStatus.NOVO,
                        created_at=datetime.strptime(row[7], "%d/%m/%Y %H:%M") if row[7] else datetime.now(),
                        updated_at=datetime.strptime(row[8], "%d/%m/%Y %H:%M") if row[8] else None,
                        notas=row[9] or None
                    )
                    leads.append(lead)
                except Exception as e:
                    logger.warning(f"Erro ao parsear linha: {row} - {e}")
                    continue
            
            return leads
            
        except HttpError as e:
            logger.error(f"Erro HTTP ao buscar leads: {e}")
            return []
        except Exception as e:
            logger.error(f"Erro ao buscar leads: {e}")
            return []
    
    async def update_lead_status(
        self, 
        lead_id: str, 
        status: LeadStatus,
        notas: Optional[str] = None
    ) -> bool:
        """Atualiza o status de um lead"""
        if not self.settings.is_google_configured:
            return False
        
        service = self._get_service()
        if not service:
            return False
        
        try:
            # Busca todas as linhas para encontrar o lead
            result = service.spreadsheets().values().get(
                spreadsheetId=self.settings.google_spreadsheet_id,
                range=f"{self.SHEET_NAME}!A:A"
            ).execute()
            
            values = result.get("values", [])
            row_index = None
            
            for i, row in enumerate(values):
                if row and row[0] == lead_id:
                    row_index = i + 1  # 1-indexed
                    break
            
            if row_index is None:
                logger.warning(f"Lead {lead_id} não encontrado")
                return False
            
            # Atualiza status e data
            now = datetime.now().strftime("%d/%m/%Y %H:%M")
            updates = [
                {
                    "range": f"{self.SHEET_NAME}!G{row_index}",
                    "values": [[status.value]]
                },
                {
                    "range": f"{self.SHEET_NAME}!I{row_index}",
                    "values": [[now]]
                }
            ]
            
            if notas:
                updates.append({
                    "range": f"{self.SHEET_NAME}!J{row_index}",
                    "values": [[notas]]
                })
            
            service.spreadsheets().values().batchUpdate(
                spreadsheetId=self.settings.google_spreadsheet_id,
                body={
                    "valueInputOption": "USER_ENTERED",
                    "data": updates
                }
            ).execute()
            
            logger.info(f"Lead {lead_id} atualizado para status {status.value}")
            return True
            
        except Exception as e:
            logger.error(f"Erro ao atualizar lead: {e}")
            return False


# Singleton
_sheets_service: Optional[GoogleSheetsService] = None


def get_sheets_service() -> GoogleSheetsService:
    """Retorna instância singleton do serviço"""
    global _sheets_service
    if _sheets_service is None:
        _sheets_service = GoogleSheetsService()
    return _sheets_service
