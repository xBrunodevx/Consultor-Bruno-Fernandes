"""
Modelos de dados para Leads.
Utiliza Pydantic para validação e serialização.
"""
import re
from datetime import datetime
from enum import Enum
from typing import Optional
from pydantic import BaseModel, Field, field_validator


class LeadStatus(str, Enum):
    """Status possíveis de um lead"""
    NOVO = "novo"
    CONTATADO = "contatado"
    NEGOCIANDO = "negociando"
    CONVERTIDO = "convertido"
    PERDIDO = "perdido"


class LeadBase(BaseModel):
    """Campos base de um lead"""
    nome: str = Field(..., min_length=3, max_length=100, description="Nome completo do cliente")
    whatsapp: str = Field(..., description="Número de WhatsApp no formato (XX) XXXXX-XXXX")
    consumo: str = Field(..., description="Valor médio da conta de luz")


class LeadCreate(LeadBase):
    """Modelo para criação de lead (dados do formulário)"""
    
    @field_validator("nome")
    @classmethod
    def validate_nome(cls, v: str) -> str:
        """Valida e limpa o nome"""
        v = v.strip()
        if len(v) < 3:
            raise ValueError("Nome deve ter pelo menos 3 caracteres")
        return v.title()  # Capitaliza cada palavra
    
    @field_validator("whatsapp")
    @classmethod
    def validate_whatsapp(cls, v: str) -> str:
        """Valida formato do WhatsApp"""
        v = v.strip()
        pattern = r"^\(\d{2}\)\s?\d{4,5}-?\d{4}$"
        if not re.match(pattern, v):
            raise ValueError("Formato inválido. Use: (XX) XXXXX-XXXX")
        return v
    
    @field_validator("consumo")
    @classmethod
    def validate_consumo(cls, v: str) -> str:
        """Valida formato do valor"""
        v = v.strip()
        if not v:
            raise ValueError("Valor da conta é obrigatório")
        return v


class LeadInDB(LeadBase):
    """Modelo completo do lead no banco de dados"""
    id: str = Field(..., description="ID único do lead")
    consumo_valor: float = Field(..., description="Valor numérico do consumo")
    arquivo_url: Optional[str] = Field(None, description="URL do arquivo no Google Drive")
    arquivo_nome: Optional[str] = Field(None, description="Nome original do arquivo")
    status: LeadStatus = Field(default=LeadStatus.NOVO, description="Status do lead")
    created_at: datetime = Field(default_factory=datetime.now, description="Data de criação")
    updated_at: Optional[datetime] = Field(None, description="Data de atualização")
    notas: Optional[str] = Field(None, description="Notas internas sobre o lead")


class LeadResponse(BaseModel):
    """Resposta da API após criar lead"""
    success: bool
    message: str
    lead_id: Optional[str] = None


class LeadListResponse(BaseModel):
    """Resposta da API para listagem de leads"""
    success: bool
    total: int
    leads: list[LeadInDB]


# ================================
# Funções utilitárias
# ================================

def extract_phone_digits(phone: str) -> str:
    """Extrai apenas os dígitos do telefone"""
    return re.sub(r"\D", "", phone)


def format_phone(phone: str) -> str:
    """Formata telefone para padrão brasileiro"""
    digits = extract_phone_digits(phone)
    if len(digits) == 11:
        return f"({digits[:2]}) {digits[2:7]}-{digits[7:]}"
    elif len(digits) == 10:
        return f"({digits[:2]}) {digits[2:6]}-{digits[6:]}"
    return phone


def parse_currency(value: str) -> float:
    """
    Converte string de moeda brasileira para float.
    Exemplos: "R$ 1.234,56" -> 1234.56
    """
    # Remove prefixo de moeda e espaços
    value = value.replace("R$", "").strip()
    # Remove pontos de milhar
    value = value.replace(".", "")
    # Substitui vírgula decimal por ponto
    value = value.replace(",", ".")
    
    try:
        return float(value)
    except ValueError:
        return 0.0


def format_currency(value: float) -> str:
    """Formata float para moeda brasileira"""
    return f"R$ {value:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
