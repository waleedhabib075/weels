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
  [key: string]: any; // For any additional properties
};

interface SocialIntentsGlobal {
  settings: SocialIntentsSettings;
  sendMessage?: (message: string) => void;
}

declare global {
  interface Window {
    SocialIntents: SocialIntentsGlobal;
  }
}

export {}; // This file needs to be a module
