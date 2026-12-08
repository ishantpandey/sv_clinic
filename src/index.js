import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/inter/wght.css';
import './clinic.css';
import App from './Clinic.jsx';

createRoot(document.getElementById('root')).render(React.createElement(App));