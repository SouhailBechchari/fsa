import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import AccesPage from './AccesPage'
createRoot(document.getElementById('root')!).render(<StrictMode><AccesPage /></StrictMode>)
