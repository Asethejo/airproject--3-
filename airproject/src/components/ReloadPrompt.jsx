import React from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { Snackbar, Button, Alert } from '@mui/material';

export default function ReloadPrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered: ' + r)
    },
    onRegisterError(error) {
      console.log('SW registration error', error)
    },
  })

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  return (
    <Snackbar
      open={offlineReady || needRefresh}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert 
        severity="info" 
        sx={{ width: '100%', alignItems: 'center' }}
        action={
          <React.Fragment>
            {needRefresh && (
              <Button color="inherit" size="small" onClick={() => updateServiceWorker(true)}>
                Refresh
              </Button>
            )}
            <Button color="inherit" size="small" onClick={close}>
              Later
            </Button>
          </React.Fragment>
        }
      >
        {offlineReady
          ? <span>App ready to work offline</span>
          : <span>A new version of AirIndx is available.</span>}
      </Alert>
    </Snackbar>
  )
}
