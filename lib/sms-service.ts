// SMS Service Integration (Twilio)
// For development, we'll use a mock implementation
// In production, install: npm install twilio

// TypeScript interface for Twilio client
interface TwilioClient {
  messages: {
    create: (options: { body: string; from: string; to: string }) => Promise<{ sid: string }>;
  };
}

class SMSService {
  private client: any;
  private fromNumber: string;

  constructor() {
    // Initialize Twilio client (when environment variables are available)
    // For production, uncomment the following and install twilio:
    // npm install twilio
    try {
      this.client = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN 
        ? require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
        : null;
    } catch (error) {
      console.warn('Twilio not available, using mock SMS service');
      this.client = null;
    }
    
    this.fromNumber = process.env.TWILIO_PHONE_NUMBER || '';
  }

  // Send SMS notification
  async sendSMS(to: string, message: string): Promise<{ success: boolean; error?: string }> {
    try {
      if (!this.client || !this.fromNumber) {
        console.log('📱 SMS Service (Mock): Would send to', to);
        console.log('📱 SMS Message:', message);
        return { success: true }; // Mock success for development
      }

      const result = await this.client.messages.create({
        body: message,
        from: this.fromNumber,
        to: to
      });

      console.log('SMS sent successfully:', result.sid);
      return { success: true };
    } catch (error: any) {
      console.error('Error sending SMS:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to send SMS' 
      };
    }
  }

  // Format notification message for SMS
  formatSMSMessage(title: string, message: string, type: string): string {
    const prefix = this.getSMSTypePrefix(type);
    return `${prefix} ${title}\n${message}`;
  }

  private getSMSTypePrefix(type: string): string {
    const prefixes = {
      car_offer: '🚗',
      service_update: '🔧',
      job_request: '📋',
      payment: '💳',
      appointment: '📅',
      system_alert: '⚠️'
    };
    return prefixes[type as keyof typeof prefixes] || '📢';
  }

  // Check if SMS is available
  isConfigured(): boolean {
    return !!(this.client && this.fromNumber);
  }
}

export const smsService = new SMSService();
export default smsService;