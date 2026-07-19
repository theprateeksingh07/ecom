'use client';

import { useState, useEffect } from 'react';
import { useToastStore } from '@/store/toastStore';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const addToast = useToastStore((state) => state.addToast);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      addToast('Connection restored. You are back online.', 'success');
    };

    const handleOffline = () => {
      setIsOnline(false);
      addToast('Network connection lost. Browsing in offline mode.', 'info');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [addToast]);

  return isOnline;
}
