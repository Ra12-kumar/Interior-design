import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource-variable/newsreader/wght.css'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/instrument-sans/index.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/sections.css'
import './styles/forms.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Production pages are pre-rendered; the dev server serves an empty shell.
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
