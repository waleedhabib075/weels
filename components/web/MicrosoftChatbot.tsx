import React, { useEffect, useState } from 'react';
import { Platform } from 'react-native';

// --- Singleton Script Loader ---
// This logic is outside the component to ensure it only runs once per page load,
// preventing the "redeclaration" error caused by component re-mounting.

let scriptPromise: Promise<void> | null = null;

const loadMicrosoftChatScript = (): Promise<void> => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('Not in a browser environment.'));
  }

  // --- Set Content Security Policy (CSP) ---
  // This allows the Microsoft script to load its iframe content from the necessary domains.
  let meta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('http-equiv', 'Content-Security-Policy');
    document.head.appendChild(meta);
  }
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://res.public.onecdn.static.microsoft",
    "style-src 'self' 'unsafe-inline'",
    "frame-src 'self' https://res.public.onecdn.static.microsoft https://customerconnect.teams.usercontent.microsoft",
    "connect-src 'self' https://res.public.onecdn.static.microsoft https://customerconnect.teams.usercontent.microsoft"
  ].join('; ');

  if (meta.getAttribute('content') !== csp) {
    meta.setAttribute('content', csp);
  }
  // ----------------------------------------

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    if (document.getElementById('chatbot')) {
      console.log('Microsoft Chat script already exists in DOM.');
      return resolve();
    }

    console.log('Loading Microsoft Chat script...');
    const script = document.createElement('script');
    script.id = 'chatbot';
    script.src = 'https://res.public.onecdn.static.microsoft/customerconnect/v1/7dttl/init.js';
    script.setAttribute('environmentId', 'b91c786b-4896-eb96-9d67-d2725892a91b');
    script.crossOrigin = 'anonymous';
    script.defer = true;

    script.onload = () => {
      console.log('Microsoft Chat script loaded successfully.');
      resolve();
    };

    script.onerror = () => {
      console.error('Failed to load Microsoft Chat script.');
      // Reset promise so we can try again on next component mount
      scriptPromise = null; 
      reject(new Error('Failed to load the Microsoft Chat script.'));
    };

    document.body.appendChild(script); // Append to body for better compatibility
  });

  return scriptPromise;
};

// --- React Component ---

const WebChatWidget = () => {
  useEffect(() => {
    // This timeout is a workaround for a race condition where the Microsoft script
    // executes before React has fully rendered the container div.
    const timer = setTimeout(() => {
      loadMicrosoftChatScript()
        .then(() => {
          console.log('Microsoft Chat script has been successfully loaded.');
        })
        .catch((err) => {
          console.error('Failed to load Microsoft Chat script:', err.message);
        });
    }, 500); // 500ms delay to ensure the DOM is ready

    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  // Render a container for the chatbot. The script looks for a specific element
  // to attach to, and this provides a stable target.
  return <div id="chatbot-container"></div>;
};

// --- Styles ---

const webStyles = {
  container: {
    position: 'fixed' as const,
    bottom: 20,
    right: 20,
    zIndex: 1000,
  },
  chatButton: {
    backgroundColor: '#6264A7',
    color: 'white',
    border: 'none',
    borderRadius: 25,
    padding: '12px 24px',
    fontSize: 16,
    fontWeight: '600' as const,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s ease',
  },
  errorMessage: {
    color: '#d32f2f',
    fontSize: 12,
    marginTop: 8,
    padding: 12,
    backgroundColor: '#ffebee',
    borderRadius: 6,
    border: '1px solid #ffcdd2',
    maxWidth: 250,
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
};

export default WebChatWidget;