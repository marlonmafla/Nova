from pydantic import EmailStr
import os
from datetime import datetime
from app.core.settings import settings

# Proveedor Resend (opcional)
import resend

# SMTP estándar
import smtplib
import ssl
from email.message import EmailMessage

# Configurar api key si existe
resend.api_key = getattr(settings, "RESEND_API_KEY", None)


def _send_html_via_resend(to: str, subject: str, html: str) -> bool:
    try:
        if not settings.RESEND_API_KEY or not settings.RESEND_FROM_EMAIL:
            return False
        resend.Emails.send({
            "from": str(settings.RESEND_FROM_EMAIL),
            "to": [str(to)],
            "subject": subject,
            "html": html,
        })
        return True
    except Exception as e:
        # Log liviano para diagnóstico local
        print(f"[Email] Resend falló: {e}")
        return False


def _send_html_via_smtp(to: str, subject: str, html: str) -> bool:
    try:
        msg = EmailMessage()
        msg["Subject"] = subject
        msg["From"] = str(settings.MAIL_FROM)
        msg["To"] = to
        msg.set_content("Este mensaje requiere un cliente con soporte HTML.")
        msg.add_alternative(html, subtype="html")

        if settings.MAIL_SSL:
            context = ssl.create_default_context()
            with smtplib.SMTP_SSL(settings.MAIL_SERVER, settings.MAIL_PORT, context=context) as server:
                server.login(settings.MAIL_USERNAME, settings.MAIL_PASSWORD)
                server.send_message(msg)
        else:
            with smtplib.SMTP(settings.MAIL_SERVER, settings.MAIL_PORT) as server:
                if settings.MAIL_TLS:
                    context = ssl.create_default_context()
                    server.starttls(context=context)
                server.login(settings.MAIL_USERNAME, settings.MAIL_PASSWORD)
                server.send_message(msg)
        return True
    except Exception as e:
        print(f"[Email] SMTP falló: {e}")
        return False


def _send_html_email(to: str, subject: str, html: str) -> bool:
    # Intenta Resend y, si no está configurado o falla, usa SMTP
    if _send_html_via_resend(to, subject, html):
        return True
    # Fallback SMTP
    ok = _send_html_via_smtp(to, subject, html)
    if not ok:
        # Guardar copia local para depuración y no romper el flujo
        try:
            os.makedirs("static/emails", exist_ok=True)
            ts = datetime.now().strftime("%Y%m%d_%H%M%S")
            safe_subject = subject.replace(" ", "_")[:40]
            file_path = os.path.join("static/emails", f"{ts}_{safe_subject}.html")
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(html)
            print(f"[Email] Fallback: correo guardado en {file_path}")
        except Exception as e:
            print(f"[Email] Error guardando copia local: {e}")
        # No romper el flujo
        return False
    return True


async def send_code_email(email: EmailStr, code: str):
    html_content = f"""
    <html>
        <body style='font-family: Inter, Arial, sans-serif; background: #0b0f1a; padding: 24px;'>
            <div style='max-width:640px;margin:auto;background:rgba(255,255,255,0.06);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:28px;'>
                <h2 style='color:#f59e0b;text-align:center;margin:0 0 8px'>Nova • Fashion Lab</h2>
                <p style='color:#e5e7eb;text-align:center;margin:0 0 18px'>Recuperación de contraseña</p>
                <p style='color:#cbd5e1'>Hola, has solicitado recuperar tu contraseña. Usa el siguiente código:</p>
                <div style='display:flex;justify-content:center;align-items:center;margin:18px 0'>
                    <div style='font-size:34px;letter-spacing:6px;color:#fff;background:linear-gradient(90deg,#f0abfc,#f59e0b);-webkit-background-clip:text;background-clip:text;'>
                        {code}
                    </div>
                </div>
                <p style='color:#94a3b8;font-size:14px'>El código expira en 10 minutos. Si no solicitaste este cambio, ignora este mensaje.</p>
                <hr style='border:none;border-top:1px solid rgba(255,255,255,0.12);margin:20px 0' />
                <p style='color:#cbd5e1;font-size:14px'>Equipo Nova • Fashion Lab</p>
            </div>
        </body>
    </html>
    """

    try:
        _send_html_email(str(email), "Código de recuperación - Nova • Fashion Lab", html_content)
    except Exception:
        # No interrumpir el flujo de recuperación si el proveedor de email falla
        pass


async def send_welcome_email(email: EmailStr, username: str):
    html_content = f"""
    <html>
        <body style='font-family: Inter, Arial, sans-serif; background: #0b0f1a; padding: 24px;'>
            <div style='max-width:640px;margin:auto;background:rgba(255,255,255,0.06);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:28px;'>
                <h2 style='color:#f59e0b;text-align:center;margin:0 0 8px'>Bienvenido a Nova • Fashion Lab</h2>
                <p style='color:#cbd5e1'>Hola {username}, ¡tu cuenta ha sido creada con éxito!</p>
                <p style='color:#cbd5e1'>Desde ahora podrás explorar tendencias, productos y toda la experiencia Nova.</p>
                <p style='color:#94a3b8;font-size:14px'>Si no reconoces este registro, responde a este correo para ayudarnos a mantener tu cuenta segura.</p>
                <hr style='border:none;border-top:1px solid rgba(255,255,255,0.12);margin:20px 0' />
                <p style='color:#cbd5e1;font-size:14px'>Equipo Nova • Fashion Lab</p>
            </div>
        </body>
    </html>
    """

    try:
        _send_html_email(str(email), "¡Bienvenido a Nova!", html_content)
    except Exception:
        # El envío de bienvenida no debe bloquear el registro
        pass