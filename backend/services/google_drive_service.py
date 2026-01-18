"""
Serviço de integração com Google Drive.
Responsável por fazer upload de arquivos (faturas de energia).
"""
import io
import json
import logging
from typing import Optional, Tuple

from google.oauth2 import service_account
from googleapiclient.discovery import build
from googleapiclient.http import MediaIoBaseUpload
from googleapiclient.errors import HttpError

from config.settings import get_settings

logger = logging.getLogger(__name__)


class GoogleDriveService:
    """Serviço para operações com Google Drive"""
    
    # Escopo necessário para upload
    SCOPES = ["https://www.googleapis.com/auth/drive.file"]
    
    # Tipos MIME permitidos
    ALLOWED_MIME_TYPES = {
        "application/pdf": ".pdf",
        "image/jpeg": ".jpg",
        "image/png": ".png",
        "image/jpg": ".jpg"
    }
    
    # Tamanho máximo: 10MB
    MAX_FILE_SIZE = 10 * 1024 * 1024
    
    def __init__(self):
        self.settings = get_settings()
        self._service = None
    
    def _get_credentials(self) -> Optional[service_account.Credentials]:
        """Carrega credenciais do JSON"""
        if not self.settings.google_credentials_json:
            return None
        
        try:
            creds_dict = json.loads(self.settings.google_credentials_json)
            return service_account.Credentials.from_service_account_info(
                creds_dict, 
                scopes=self.SCOPES
            )
        except Exception as e:
            logger.error(f"Erro ao carregar credenciais Drive: {e}")
            return None
    
    def _get_service(self):
        """Retorna instância do serviço Drive (lazy loading)"""
        if self._service is None:
            credentials = self._get_credentials()
            if credentials:
                self._service = build("drive", "v3", credentials=credentials)
        return self._service
    
    def validate_file(
        self, 
        content_type: str, 
        file_size: int
    ) -> Tuple[bool, str]:
        """
        Valida o arquivo antes do upload.
        Retorna (válido, mensagem de erro)
        """
        if content_type not in self.ALLOWED_MIME_TYPES:
            return False, f"Tipo de arquivo não permitido: {content_type}"
        
        if file_size > self.MAX_FILE_SIZE:
            size_mb = self.MAX_FILE_SIZE / (1024 * 1024)
            return False, f"Arquivo muito grande. Máximo: {size_mb}MB"
        
        return True, ""
    
    async def upload_file(
        self,
        file_content: bytes,
        filename: str,
        content_type: str,
        lead_id: str
    ) -> Optional[str]:
        """
        Faz upload de arquivo para o Google Drive.
        Retorna a URL pública do arquivo ou None se falhar.
        """
        if not self.settings.is_drive_configured:
            logger.warning("Google Drive não configurado")
            return None
        
        service = self._get_service()
        if not service:
            return None
        
        try:
            # Gera nome único para o arquivo
            extension = self.ALLOWED_MIME_TYPES.get(content_type, "")
            safe_filename = f"lead_{lead_id}_{filename}"
            
            # Metadata do arquivo
            file_metadata = {
                "name": safe_filename,
                "parents": [self.settings.google_drive_folder_id]
            }
            
            # Cria stream do conteúdo
            file_stream = io.BytesIO(file_content)
            media = MediaIoBaseUpload(
                file_stream,
                mimetype=content_type,
                resumable=True
            )
            
            # Faz o upload
            file = service.files().create(
                body=file_metadata,
                media_body=media,
                fields="id, webViewLink"
            ).execute()
            
            file_id = file.get("id")
            
            # Torna o arquivo acessível por link
            service.permissions().create(
                fileId=file_id,
                body={
                    "role": "reader",
                    "type": "anyone"
                }
            ).execute()
            
            # Retorna o link de visualização
            web_link = file.get("webViewLink")
            logger.info(f"Arquivo {filename} enviado para Drive: {file_id}")
            
            return web_link
            
        except HttpError as e:
            logger.error(f"Erro HTTP ao fazer upload: {e}")
            return None
        except Exception as e:
            logger.error(f"Erro ao fazer upload: {e}")
            return None
    
    async def delete_file(self, file_url: str) -> bool:
        """
        Deleta um arquivo do Drive usando a URL.
        Extrai o ID do arquivo da URL.
        """
        if not self.settings.is_drive_configured:
            return False
        
        service = self._get_service()
        if not service:
            return False
        
        try:
            # Extrai o file_id da URL
            # URL típica: https://drive.google.com/file/d/FILE_ID/view
            if "/d/" in file_url:
                file_id = file_url.split("/d/")[1].split("/")[0]
            else:
                logger.warning(f"Não foi possível extrair file_id de: {file_url}")
                return False
            
            service.files().delete(fileId=file_id).execute()
            logger.info(f"Arquivo {file_id} deletado do Drive")
            return True
            
        except HttpError as e:
            if e.resp.status == 404:
                logger.warning(f"Arquivo não encontrado no Drive")
                return True  # Considera sucesso se já não existe
            logger.error(f"Erro HTTP ao deletar arquivo: {e}")
            return False
        except Exception as e:
            logger.error(f"Erro ao deletar arquivo: {e}")
            return False


# Singleton
_drive_service: Optional[GoogleDriveService] = None


def get_drive_service() -> GoogleDriveService:
    """Retorna instância singleton do serviço"""
    global _drive_service
    if _drive_service is None:
        _drive_service = GoogleDriveService()
    return _drive_service
