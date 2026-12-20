import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import FormationsPage from './FormationsPage'
createRoot(document.getElementById('root')!).render(<StrictMode><FormationsPage /></StrictMode>)
