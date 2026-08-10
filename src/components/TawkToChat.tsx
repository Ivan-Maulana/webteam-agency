import React, { useEffect } from 'react';

declare global {
  interface Window {
    Tawk_API?: any;
    Tawk_LoadStart?: Date;
  }
}

interface TawkToChatProps {
  propertyId?: string;
  widgetId?: string;
}

export const TawkToChat: React.FC<TawkToChatProps> = ({
  propertyId = import.meta.env.VITE_TAWKTO_PROPERTY_ID || '6a79ddeb45989d1d4159acee',
  widgetId = import.meta.env.VITE_TAWKTO_WIDGET_ID || '1jvm0loe8',
}) => {
  useEffect(() => {
    if (!propertyId) return;

    // Check if script already added
    const existingScript = document.getElementById('tawkto-script');
    if (existingScript) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const s1 = document.createElement('script');
    s1.id = 'tawkto-script';
    s1.async = true;
    s1.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');

    const s0 = document.getElementsByTagName('script')[0];
    if (s0 && s0.parentNode) {
      s0.parentNode.insertBefore(s1, s0);
    } else {
      document.head.appendChild(s1);
    }

    return () => {
      // Optional cleanup on unmount
      const script = document.getElementById('tawkto-script');
      if (script && script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [propertyId, widgetId]);

  return null;
};

// Helper functions untuk memicu Tawk.to dari mana saja di kode React Anda
export const openTawkChat = () => {
  if (window.Tawk_API && typeof window.Tawk_API.maximize === 'function') {
    window.Tawk_API.maximize();
  } else if (window.Tawk_API && typeof window.Tawk_API.toggle === 'function') {
    window.Tawk_API.toggle();
  }
};

export const closeTawkChat = () => {
  if (window.Tawk_API && typeof window.Tawk_API.minimize === 'function') {
    window.Tawk_API.minimize();
  }
};

export const hideTawkWidget = () => {
  if (window.Tawk_API && typeof window.Tawk_API.hideWidget === 'function') {
    window.Tawk_API.hideWidget();
  }
};

export const showTawkWidget = () => {
  if (window.Tawk_API && typeof window.Tawk_API.showWidget === 'function') {
    window.Tawk_API.showWidget();
  }
};

export const setTawkVisitorAttributes = (attributes: { name?: string; email?: string; phone?: string; [key: string]: any }) => {
  if (window.Tawk_API && typeof window.Tawk_API.setAttributes === 'function') {
    window.Tawk_API.setAttributes(attributes, (error?: any) => {
      if (error) console.error('Tawk_API setAttributes error:', error);
    });
  }
};


