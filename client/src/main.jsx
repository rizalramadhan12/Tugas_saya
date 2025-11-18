import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import props
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* memanggil props */}
    <App />
  </StrictMode>,
)