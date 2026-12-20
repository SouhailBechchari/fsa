import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import PratiquePage from './PratiquePage'
createRoot(document.getElementById('root')!).render(<StrictMode><PratiquePage /></StrictMode>)
