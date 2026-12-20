import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NotFound from './NotFound.jsx'
import { isPortfolioHomePath } from './navigationCommands.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isPortfolioHomePath(window.location.pathname) ? <App /> : <NotFound />}
  </StrictMode>,
)
