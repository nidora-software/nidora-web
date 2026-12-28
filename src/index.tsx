import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/index.css';
import { ThemeProvider } from "./components/ThemeContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import App from './App';
import { startAnalytics } from './firebase';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
startAnalytics();

root.render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);