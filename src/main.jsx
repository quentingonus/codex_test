import React from 'react';
import { createRoot } from 'react-dom/client';
import { IonApp, IonContent, setupIonicReact } from '@ionic/react';
import '@ionic/react/css/core.css';
import '@ionic/react/css/structure.css';

setupIonicReact();

const heading = window.location.pathname === '/' ? 'Ionic React fixture' : 'Ionic React guide';
createRoot(document.getElementById('root')).render(
  <IonApp><IonContent><main><h1>{heading}</h1></main></IonContent></IonApp>,
);
