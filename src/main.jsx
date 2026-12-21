import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './styles/global.css'
import './styles/motion.css'
import './styles/projects.css'
import './styles/contact.css'
import './styles/navigation.css'
import PortfolioPage from './pages/PortfolioPage'

createRoot(document.getElementById('root')).render(<PortfolioPage />)
