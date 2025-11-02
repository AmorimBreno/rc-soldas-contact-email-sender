// emails/contact-template.js

export function getContactEmailTemplate(data) {
  const { fullname, company, number, email, details } = data;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Novo Contato - RC Soldas</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: bold;">
                <span style="color: #facc15;">RC</span> SOLDAS
              </h1>
              <p style="margin: 10px 0 0 0; color: #cbd5e1; font-size: 14px;">
                Novo contato recebido pelo site
              </p>
            </td>
          </tr>

          <!-- Conteúdo -->
          <tr>
            <td style="padding: 40px 30px;">
              
              <!-- Mensagem de introdução -->
              <p style="margin: 0 0 30px 0; color: #334155; font-size: 16px; line-height: 1.6;">
                Olá! Você recebeu um novo contato através do site <strong>rcsoldas.com.br</strong>
              </p>

              <!-- Informações do contato -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e2e8f0; border-radius: 6px; overflow: hidden;">
                
                <!-- Nome completo -->
                <tr>
                  <td style="background-color: #f8fafc; padding: 15px 20px; border-bottom: 1px solid #e2e8f0; width: 35%;">
                    <strong style="color: #475569; font-size: 14px;">👤 Nome:</strong>
                  </td>
                  <td style="padding: 15px 20px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 14px;">
                    ${fullname}
                  </td>
                </tr>

                <!-- Empresa -->
                <tr>
                  <td style="background-color: #f8fafc; padding: 15px 20px; border-bottom: 1px solid #e2e8f0;">
                    <strong style="color: #475569; font-size: 14px;">🏢 Empresa:</strong>
                  </td>
                  <td style="padding: 15px 20px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 14px;">
                    ${company || 'Não informado'}
                  </td>
                </tr>

                <!-- Celular -->
                <tr>
                  <td style="background-color: #f8fafc; padding: 15px 20px; border-bottom: 1px solid #e2e8f0;">
                    <strong style="color: #475569; font-size: 14px;">📱 Celular:</strong>
                  </td>
                  <td style="padding: 15px 20px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 14px;">
                    <a href="tel:${number}" style="color: #0ea5e9; text-decoration: none;">${number}</a>
                  </td>
                </tr>

                <!-- Email -->
                <tr>
                  <td style="background-color: #f8fafc; padding: 15px 20px;">
                    <strong style="color: #475569; font-size: 14px;">✉️ Email:</strong>
                  </td>
                  <td style="padding: 15px 20px; color: #0f172a; font-size: 14px;">
                    <a href="mailto:${email}" style="color: #0ea5e9; text-decoration: none;">${email}</a>
                  </td>
                </tr>

              </table>

              <!-- Mensagem/Detalhes -->
              ${
                details
                  ? `
              <div style="margin-top: 30px;">
                <h3 style="margin: 0 0 15px 0; color: #0f172a; font-size: 18px; font-weight: 600;">
                  💬 Mensagem:
                </h3>
                <div style="background-color: #f8fafc; border-left: 4px solid #facc15; padding: 20px; border-radius: 4px;">
                  <p style="margin: 0; color: #334155; font-size: 14px; line-height: 1.8; white-space: pre-wrap;">${details}</p>
                </div>
              </div>
              `
                  : ''
              }

              <!-- Botão de ação -->
              <div style="margin-top: 40px; text-align: center;">
                <a href="mailto:${email}?subject=Re: Contato RC Soldas" 
                   style="display: inline-block; background-color: #facc15; color: #0f172a; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: bold; font-size: 16px;">
                  Responder por Email
                </a>
              </div>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
              <p style="margin: 0 0 10px 0; color: #64748b; font-size: 12px;">
                Este email foi enviado automaticamente através do formulário de contato do site
              </p>
              <p style="margin: 0; color: #64748b; font-size: 12px;">
                <strong style="color: #facc15;">RC Soldas</strong> | 
                <a href="https://rcsoldas.com.br" style="color: #0ea5e9; text-decoration: none;">rcsoldas.com.br</a> | 
                (11) 99241-8718
              </p>
              <p style="margin: 15px 0 0 0; color: #94a3b8; font-size: 11px;">
                Av. Gen. Asdrúbal da Cunha, 753 - Jardim Arpoador, São Paulo - SP
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}
