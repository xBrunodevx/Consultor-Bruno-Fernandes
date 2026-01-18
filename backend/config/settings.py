"""
Configurações centralizadas da aplicação.
Utiliza Pydantic Settings para validação e carregamento de variáveis de ambiente.
"""
from functools import lru_cache
from typing import Optional
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Configurações da aplicação carregadas do .env"""
    
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore"
    )
    
    # ========================
    # Aplicação
    # ========================
    app_name: str = "Catarinna's Energia Solar API"
    app_version: str = "1.0.0"
    debug: bool = False
    environment: str = "development"  # development, staging, production
    
    # ========================
    # CORS
    # ========================
    cors_origins: str = "http://localhost:3000,http://localhost:5173"
    
    @property
    def cors_origins_list(self) -> list[str]:
        """Retorna lista de origens permitidas"""
        return [origin.strip() for origin in self.cors_origins.split(",")]
    
    # ========================
    # Google Cloud
    # ========================
    google_credentials_json: Optional[str] = None  # JSON string das credenciais
    google_spreadsheet_id: Optional[str] = None
    google_drive_folder_id: Optional[str] = None
    
    # ========================
    # Email (SMTP)
    # ========================
    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 587
    smtp_user: Optional[str] = None
    smtp_password: Optional[str] = None  # App Password do Gmail
    email_from: Optional[str] = None
    email_to: Optional[str] = None  # Email para receber notificações
    
    # ========================
    # WhatsApp (Opcional - para futuro)
    # ========================
    whatsapp_api_url: Optional[str] = None
    whatsapp_api_token: Optional[str] = None
    
    # ========================
    # Validações
    # ========================
    @property
    def is_google_configured(self) -> bool:
        """Verifica se as credenciais do Google estão configuradas"""
        return bool(
            self.google_credentials_json and 
            self.google_spreadsheet_id
        )
    
    @property
    def is_email_configured(self) -> bool:
        """Verifica se o email está configurado"""
        return bool(
            self.smtp_user and 
            self.smtp_password and 
            self.email_to
        )
    
    @property
    def is_drive_configured(self) -> bool:
        """Verifica se o Google Drive está configurado"""
        return bool(
            self.google_credentials_json and 
            self.google_drive_folder_id
        )


@lru_cache()
def get_settings() -> Settings:
    """
    Retorna instância cacheada das configurações.
    O cache evita recarregar o .env em cada request.
    """
    return Settings()
