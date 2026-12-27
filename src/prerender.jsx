import { renderToString } from 'react-dom/server'
import App from './App.jsx'
export { SITE, SEO } from './seo.js'
export { STUDIO } from './data.js'
export const render = () => renderToString(<App />)
