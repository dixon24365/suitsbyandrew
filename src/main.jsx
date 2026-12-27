import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
document.documentElement.classList.add('fx')
createRoot(document.getElementById('root')).render(<App />)
