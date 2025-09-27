import { EmailService } from '@/application/services/EmailService';
import { env } from '@/config/env';

interface BrevoEmailRequest {
  sender: {
    name: string;
    email: string;
  };
  to: Array<{
    email: string;
    name: string;
  }>;
  subject: string;
  htmlContent: string;
}

export class BrevoEmailService implements EmailService {
  private readonly baseUrl = 'https://api.brevo.com/v3';

  async sendPasswordResetCode(
    to: string,
    resetCode: string,
    recipientName?: string
  ): Promise<void> {
    const emailData: BrevoEmailRequest = {
      sender: {
        name: env.BREVO_SENDER_NAME,
        email: env.BREVO_SENDER_EMAIL
      },
      to: [
        {
          email: to,
          name: recipientName || to
        }
      ],
      subject: 'Código de Recuperação de Senha - Agroconecta Biritiba Mirim',
      htmlContent: this.generatePasswordResetCodeTemplate(
        resetCode,
        recipientName || 'Usuário'
      )
    };

    try {
      const response = await fetch(`${this.baseUrl}/smtp/email`, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': env.BREVO_API_KEY,
          'content-type': 'application/json'
        },
        body: JSON.stringify(emailData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        console.error('Brevo API Error Details:', {
          status: response.status,
          statusText: response.statusText,
          error: errorData,
          apiKey: env.BREVO_API_KEY ? `${env.BREVO_API_KEY.substring(0, 10)}...` : 'NOT_SET',
          senderEmail: env.BREVO_SENDER_EMAIL
        });

        if (response.status === 401) {
          throw new Error('Erro de autenticação com Brevo: Verifique se a BREVO_API_KEY está correta e no formato xkeysib-...');
        } else if (response.status === 400 && errorData.message?.includes('sender')) {
          throw new Error(`Erro no remetente: O email ${env.BREVO_SENDER_EMAIL} deve estar verificado no painel do Brevo`);
        } else {
          throw new Error(`Brevo API Error: ${response.status} - ${errorData.message || response.statusText}`);
        }
      }

      await response.json();
    } catch (error) {

      if (error instanceof Error) {
        throw error;
      }

      throw new Error('Falha ao enviar email de recuperação de senha');
    }
  }

  private generatePasswordResetCodeTemplate(resetCode: string, recipientName: string): string {
    return `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Código de Recuperação de Senha</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .container {
            background: #f9f9f9;
            padding: 30px;
            border-radius: 10px;
            border: 1px solid #ddd;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
          }
          .header h1 {
            color: #2c3e50;
            margin: 0;
          }
          .content {
            background: white;
            padding: 25px;
            border-radius: 5px;
            margin-bottom: 20px;
          }
          .code-box {
            background: #3498db;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 8px;
            margin: 20px 0;
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 8px;
            font-family: 'Courier New', monospace;
          }
          .footer {
            text-align: center;
            color: #666;
            font-size: 14px;
            margin-top: 20px;
          }
          .warning {
            background: #fff3cd;
            border: 1px solid #ffeaa7;
            padding: 15px;
            border-radius: 5px;
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Agroconecta Biritiba Mirim</h1>
          </div>

          <div class="content">
            <h2>Código de Recuperação de Senha</h2>
            <p>Olá, <strong>${recipientName}</strong>!</p>

            <p>Recebemos uma solicitação para redefinir a senha da sua conta.</p>

            <p>Seu código de verificação é:</p>

            <div class="code-box">
              ${resetCode}
            </div>

            <p>Digite este código no aplicativo para criar sua nova senha.</p>
          </div>

          <div class="warning">
            <p><strong>⚠️ Importante:</strong></p>
            <ul>
              <li>Este código é válido por apenas 15 minutos</li>
              <li>Se você não solicitou esta recuperação, ignore este email</li>
              <li>Nunca compartilhe este código com outras pessoas</li>
              <li>O código só pode ser usado uma vez</li>
            </ul>
          </div>

          <div class="footer">
            <p>Este é um email automático, não responda.</p>
            <p>&copy; ${new Date().getFullYear()} Agroconecta Biritiba Mirim. Todos os direitos reservados.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}
