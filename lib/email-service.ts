// Email Service Integration (Resend)
import { Resend } from 'resend';

// Initialize Resend with API key from environment variables
// Add to your environment variables:
// RESEND_API_KEY=your_resend_api_key

class EmailService {
  private resend: any;
  private fromEmail: string;

  constructor() {
    this.fromEmail = process.env.FROM_EMAIL || 'noreply@weels.app';
    
    try {
      this.resend = process.env.RESEND_API_KEY 
        ? new Resend(process.env.RESEND_API_KEY)
        : null;
    } catch (error) {
      console.warn('Resend not available, using mock email service');
      this.resend = null;
    }
  }

  // Send email notification
  async sendEmail(to: string, subject: string, html: string, text?: string): Promise<{ success: boolean; error?: string }> {
    try {
      if (!this.resend) {
        console.log('📧 Email Service (Mock): Would send to', to);
        console.log('📧 Subject:', subject);
        console.log('📧 HTML:', html.substring(0, 200) + '...');
        return { success: true }; // Mock success for development
      }

      const result = await this.resend.emails.send({
        from: this.fromEmail,
        to: [to],
        subject: subject,
        html: html,
        text: text
      });

      console.log('Email sent successfully:', result.id);
      return { success: true };
    } catch (error: any) {
      console.error('Error sending email:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to send email' 
      };
    }
  }

  // Format notification email
  formatEmailHTML(title: string, message: string, type: string, userName?: string): string {
    const icon = this.getEmailTypeIcon(type);
    const color = this.getEmailTypeColor(type);
    
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${title} - Weels</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #4CAF50, #45a049); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">${icon} Weels</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            ${userName ? `<p style="font-size: 16px; color: #666;">Hello ${userName},</p>` : ''}
            
            <h2 style="color: ${color}; margin-bottom: 20px;">${title}</h2>
            
            <div style="background: #f8f9fa; padding: 20px; border-left: 4px solid ${color}; border-radius: 5px; margin: 20px 0;">
              <p style="margin: 0; font-size: 16px;">${message}</p>
            </div>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
              <p style="font-size: 14px; color: #666; margin: 0;">
                This is an automated notification from Weels. 
                <br>Open the app to see more details.
              </p>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 20px;">
            <p style="font-size: 12px; color: #999;">
              © 2025 Weels. All rights reserved.
            </p>
          </div>
        </body>
      </html>
    `;
  }

  // Format plain text version for email
  formatEmailText(title: string, message: string, type: string, userName?: string): string {
    const prefix = this.getEmailTypePrefix(type);
    return `${prefix} ${title}

${userName ? `Hello ${userName},` : ''}

${message}

---
This is an automated notification from Weels.
Open the app to see more details.

© 2025 Weels. All rights reserved.`;
  }

  private getEmailTypeIcon(type: string): string {
    const icons = {
      car_offer: '🚗',
      service_update: '🔧',
      job_request: '📋',
      payment: '💳',
      appointment: '📅',
      system_alert: '⚠️'
    };
    return icons[type as keyof typeof icons] || '📢';
  }

  private getEmailTypeColor(type: string): string {
    const colors = {
      car_offer: '#2196F3',
      service_update: '#FF9800',
      job_request: '#9C27B0',
      payment: '#4CAF50',
      appointment: '#00BCD4',
      system_alert: '#F44336'
    };
    return colors[type as keyof typeof colors] || '#666';
  }

  private getEmailTypePrefix(type: string): string {
    const prefixes = {
      car_offer: '🚗 Car Offer',
      service_update: '🔧 Service Update',
      job_request: '📋 Job Request',
      payment: '💳 Payment',
      appointment: '📅 Appointment',
      system_alert: '⚠️ System Alert'
    };
    return prefixes[type as keyof typeof prefixes] || '📢 Notification';
  }

  // Check if email service is available
  isConfigured(): boolean {
    return !!this.resend;
  }
}

export const emailService = new EmailService();
export default emailService;