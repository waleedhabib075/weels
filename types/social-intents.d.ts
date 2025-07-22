// Type definitions for Social Intents API
declare module 'social-intents' {
  export interface SocialIntentsSettings {
    website: string;
    mode?: 'chat' | 'ticket' | 'form';
    icon?: string;
    iconType?: 'png' | 'svg';
    iconSize?: number;
    iconPadding?: number;
    iconPosition?: 'br' | 'bl' | 'tr' | 'tl';
    iconHidden?: boolean;
    iconHiddenOnMobile?: boolean;
    mobile?: boolean;
    draggable?: boolean;
    dragAndDrop?: boolean;
    chatTitle?: string;
    chatSubtitle?: string;
    sessionStorage?: boolean;
    clearOnClose?: boolean;
    [key: string]: any;
  }

  export interface SocialIntentsAPI {
    settings: SocialIntentsSettings;
    sendMessage?: (message: string) => void;
    showChat?: () => void;
    hideChat?: () => void;
    clearChat?: () => void;
    onMessage?: (callback: (message: any) => void) => void;
    onChatClosed?: (callback: () => void) => void;
    onChatOpened?: (callback: () => void) => void;
  }
}

// Extend the Window interface
declare global {
  interface Window {
    SocialIntents?: import('social-intents').SocialIntentsAPI;
  }
}

// Global variable in browser
declare const SocialIntents: import('social-intents').SocialIntentsAPI | undefined;
