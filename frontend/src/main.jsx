import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import '@fontsource-variable/plus-jakarta-sans'

import './styles.css'

import ThemeProvider from '@/app/ThemeProvider'
import AppRoutes from '@/routes/AppRoutes'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <ThemeProvider>

      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>

    </ThemeProvider>

  </StrictMode>
)