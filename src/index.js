import React from 'react';
import { createRoot } from 'react-dom/client';

const heading = window.location.pathname === '/' ? 'Create React App fixture' : 'Create React App guide';
createRoot(document.getElementById('root')).render(<h1>{heading}</h1>);
