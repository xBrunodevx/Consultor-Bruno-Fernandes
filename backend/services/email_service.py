"""
Serviço de envio de emails.
Responsável por notificar sobre novos leads via SMTP.
"""
import logging
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import Optional

from config.settings import get_settings
from models.lead import LeadInDB, format_currency

logger = logging.getLogger(__name__)


class EmailService:
    """Serviço para envio de emails via SMTP"""
    
    def __init__(self):
        self.settings = get_settings()
    
    def _create_lead_email_html(self, lead: LeadInDB) -> str:
        """Cria o HTML do email de notificação de novo lead"""
        arquivo_info = ""
        if lead.arquivo_url:
            arquivo_info = f"""
            <tr>
                <td style="padding: 12px; border-bottom: 1px solid #333; color: #888;">📎 Arquivo</td>
                <td style="padding: 12px; border-bottom: 1px solid #333;">
                    <a href="{lead.arquivo_url}" style="color: #E6007E; text-decoration: none;">
                        Ver Fatura de Energia
                    </a>
                </td>
            </tr>
            """
        
        return f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0D0D0D;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                
                <!-- Header -->
                <div style="background: linear-gradient(135deg, #E6007E 0%, #FFD700 100%); padding: 30px; border-radius: 16px 16px 0 0; text-align: center;">
                    <h1 style="color: #fff; margin: 0; font-size: 24px;">🌟 Novo Lead Recebido!</h1>
                    <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0;">Catarinna's Energia Solar</p>
                </div>
                
                <!-- Content -->
                <div style="background-color: #1a1a1a; padding: 30px; border-radius: 0 0 16px 16px; border: 1px solid #333; border-top: none;">
                    
                    <p style="color: #ccc; font-size: 16px; margin-bottom: 25px;">
                        Um novo cliente interessado em energia solar acabou de preencher o formulário:
                    </p>
                    
                    <table style="width: 100%; border-collapse: collapse; background-color: #0D0D0D; border-radius: 12px; overflow: hidden;">
                        <tr>
                            <td style="padding: 12px; border-bottom: 1px solid #333; color: #888; width: 40%;">👤 Nome</td>
                            <td style="padding: 12px; border-bottom: 1px solid #333; color: #fff; font-weight: bold;">{lead.nome}</td>
                        </tr>
                        <tr>
                            <td style="padding: 12px; border-bottom: 1px solid #333; color: #888;">📱 WhatsApp</td>
                            <td style="padding: 12px; border-bottom: 1px solid #333;">
                                <a href="https://wa.me/55{lead.whatsapp.replace('(', '').replace(')', '').replace(' ', '').replace('-', '')}" 
                                   style="color: #25D366; text-decoration: none; font-weight: bold;">
                                    {lead.whatsapp}
                                </a>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding: 12px; border-bottom: 1px solid #333; color: #888;">💰 Conta de Luz</td>
                            <td style="padding: 12px; border-bottom: 1px solid #333; color: #FFD700; font-weight: bold;">{lead.consumo}</td>
                        </tr>
                        <tr>
                            <td style="padding: 12px; border-bottom: 1px solid #333; color: #888;">📅 Data</td>
                            <td style="padding: 12px; border-bottom: 1px solid #333; color: #fff;">{lead.created_at.strftime("%d/%m/%Y às %H:%M")}</td>
                        </tr>
                        {arquivo_info}
                    </table>
                    
                    <!-- CTA -->
                    <div style="text-align: center; margin-top: 30px;">
                        <a href="https://wa.me/55{lead.whatsapp.replace('(', '').replace(')', '').replace(' ', '').replace('-', '')}?text=Olá%20{lead.nome.split()[0]}!%20Sou%20da%20Catarinna%27s%20Energia%20Solar.%20Recebi%20seu%20interesse%20em%20energia%20solar!" 
                           style="display: inline-block; background: linear-gradient(135deg, #E6007E 0%, #c4006b 100%); color: #fff; padding: 15px 35px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px;">
                            💬 Responder no WhatsApp
                        </a>
                    </div>
                    
                    <!-- Economia estimada -->
                    <div style="background: linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(230, 0, 126, 0.1) 100%); border: 1px solid rgba(255, 215, 0, 0.3); border-radius: 12px; padding: 20px; margin-top: 25px; text-align: center;">
                        <p style="color: #888; margin: 0 0 8px 0; font-size: 14px;">Economia potencial estimada</p>
                        <p style="color: #FFD700; margin: 0; font-size: 28px; font-weight: bold;">
                            ~{format_currency(lead.consumo_valor * 0.95)}/mês
                        </p>
                        <p style="color: #4ade80; margin: 8px 0 0 0; font-size: 14px;">
                            ↓ Até 95% de redução na conta de luz
                        </p>
                    </div>
                    
                </div>
                
                <!-- Footer -->
                <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
                    <p>Este é um email automático do sistema de leads.</p>
                    <p>Catarinna's Energia Solar - Joinville/SC</p>
                </div>
                
            </div>
        </body>
        </html>
        """
    
    def _create_lead_email_text(self, lead: LeadInDB) -> str:
        """Cria versão texto do email (fallback)"""
        arquivo_info = f"\nArquivo: {lead.arquivo_url}" if lead.arquivo_url else ""
        
        return f"""
🌟 NOVO LEAD - Catarinna's Energia Solar

Um novo cliente interessado acabou de preencher o formulário:

👤 Nome: {lead.nome}
📱 WhatsApp: {lead.whatsapp}
💰 Conta de Luz: {lead.consumo}
📅 Data: {lead.created_at.strftime("%d/%m/%Y às %H:%M")}{arquivo_info}

---
Economia potencial: ~{format_currency(lead.consumo_valor * 0.95)}/mês

Responda pelo WhatsApp: https://wa.me/55{lead.whatsapp.replace('(', '').replace(')', '').replace(' ', '').replace('-', '')}
        """
    
    async def send_new_lead_notification(self, lead: LeadInDB) -> bool:
        """
        Envia email de notificação de novo lead.
        Retorna True se enviou com sucesso.
        """
        if not self.settings.is_email_configured:
            logger.warning("Email não configurado - notificação não enviada")
            return False
        
        try:
            # Cria mensagem
            msg = MIMEMultipart("alternative")
            msg["Subject"] = f"🌟 Novo Lead: {lead.nome} - R$ {lead.consumo}"
            msg["From"] = self.settings.email_from or self.settings.smtp_user
            msg["To"] = self.settings.email_to
            
            # Adiciona versões text e html
            text_part = MIMEText(self._create_lead_email_text(lead), "plain", "utf-8")
            html_part = MIMEText(self._create_lead_email_html(lead), "html", "utf-8")
            
            msg.attach(text_part)
            msg.attach(html_part)
            
            # Conecta e envia
            with smtplib.SMTP(self.settings.smtp_host, self.settings.smtp_port) as server:
                server.starttls()
                server.login(self.settings.smtp_user, self.settings.smtp_password)
                server.send_message(msg)
            
            logger.info(f"Email de notificação enviado para {self.settings.email_to}")
            return True
            
        except smtplib.SMTPAuthenticationError as e:
            logger.error(f"Erro de autenticação SMTP: {e}")
            return False
        except smtplib.SMTPException as e:
            logger.error(f"Erro SMTP: {e}")
            return False
        except Exception as e:
            logger.error(f"Erro ao enviar email: {e}")
            return False


# Singleton
_email_service: Optional[EmailService] = None


def get_email_service() -> EmailService:
    """Retorna instância singleton do serviço"""
    global _email_service
    if _email_service is None:
        _email_service = EmailService()
    return _email_service
