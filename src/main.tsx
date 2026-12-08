import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { hydrateSavedTheme } from './composables/useThemeStore';

// تطبيق الثيم المحفوظ فوراً عند بدء التشغيل
hydrateSavedTheme();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
