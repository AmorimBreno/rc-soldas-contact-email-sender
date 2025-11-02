// api/send-email.js
import { Resend } from 'resend';
import { getContactEmailTemplate } from '../emails/contact-template.js';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // Apenas aceitar POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  // CORS headers (se necessário)
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  try {
    const { fullname, company, number, email, details } = req.body;

    // Validação básica
    if (!fullname || !email) {
      return res.status(400).json({
        error: 'Nome e email são obrigatórios',
      });
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Email inválido',
      });
    }

    // Gerar HTML do email
    const htmlContent = getContactEmailTemplate({
      fullname,
      company,
      number,
      email,
      details,
    });

    // Enviar email
    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'contato@rcsoldas.com.br',
      to: process.env.EMAIL_TO || 'contato@rcsoldas.com.br',
      subject: `Novo contato: ${fullname} - RC Soldas`,
      html: htmlContent,
      // Email de resposta vai para o cliente
      reply_to: email,
    });

    console.log('Email enviado:', data);

    return res.status(200).json({
      message: 'Email enviado com sucesso!',
      id: data.id,
    });
  } catch (error) {
    console.error('Erro ao enviar email:', error);

    return res.status(500).json({
      error: 'Erro ao enviar email',
      details: error.message,
    });
  }
}
