// Type declarations for SocialIntents
type SocialIntentsSettings = {
  website: string;
  mode?: string;
  icon?: string;
  iconType?: string;
  iconSize?: number;
  iconPadding?: number;
  iconPosition?: string;
  iconHidden?: boolean;
  iconHiddenOnMobile?: boolean;
  mobile?: boolean;
  draggable?: boolean;
  dragAndDrop?: boolean;
  [key: string]: any;
};

interface SocialIntentsGlobal {
  settings: SocialIntentsSettings;
  sendMessage?: (message: string) => void;
}

declare global {
  // eslint-disable-next-line no-var
  var SocialIntents: SocialIntentsGlobal | undefined;
}

class SocialIntentsManager {
  private static instance: SocialIntentsManager;
  private isInitialized = false;

  private constructor() {
    // Private constructor to prevent direct construction calls
  }

  public static getInstance(): SocialIntentsManager {
    if (!SocialIntentsManager.instance) {
      SocialIntentsManager.instance = new SocialIntentsManager();
    }
    return SocialIntentsManager.instance;
  }

  public initialize(): void {
    if (this.isInitialized || typeof window === 'undefined') return;
    
    // Check if script is already loaded
    if (document.getElementById('social-intents-script')) {
      this.isInitialized = true;
      return;
    }

    // Load Social Intents script
    const script = document.createElement('script');
    script.id = 'social-intents-script';
    script.src = 'https://www.socialintents.com/api/chat/socialintents.1.4.js#2c9fa6c3982a18d101982d02610f01fa';
    script.async = true;
    
    script.onload = () => {
      if (window.SocialIntents) {
        this.isInitialized = true;
        console.log('Social Intents initialized');
      }
    };

    document.head.appendChild(script);
  }

  public sendMessage(message: string, userId: string, userName: string): void {
    if (!this.isInitialized || !window.SocialIntents) {
      console.warn('Social Intents not initialized');
      return;
    }

    try {
      // Format the message to include user info
      const formattedMessage = {
        text: message,
        userId: userId,
        userName: userName,
        timestamp: new Date().toISOString()
      };

      // Send to Social Intents if sendMessage is available
      if (window.SocialIntents.sendMessage) {
        window.SocialIntents.sendMessage(JSON.stringify(formattedMessage));
      } else {
        console.warn('Social Intents sendMessage method not available');
      }
    } catch (error) {
      console.error('Error sending message to Social Intents:', error);
    }
  }
}

export const socialIntents = SocialIntentsManager.getInstance();
