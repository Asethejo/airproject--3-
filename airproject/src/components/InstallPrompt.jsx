import React, { useState, useEffect } from 'react';
import { Button } from '@mui/material';
import { Download } from 'lucide-react';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    }
  };

  if (isInstalled || !deferredPrompt) return null;

  return (
    <Button 
      variant="contained" 
      onClick={handleInstallClick}
      startIcon={<Download size={18} />}
      sx={{ 
        bgcolor: 'var(--accent)', 
        color: '#fff', 
        '&:hover': { bgcolor: '#8b5cf6' },
        borderRadius: '20px',
        textTransform: 'none',
        px: 2,
        boxShadow: 'none'
      }}
    >
      Install AirIndx
    </Button>
  );
}
