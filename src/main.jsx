import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AsgardeoProvider } from '@asgardeo/react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import 'bootstrap-icons/font/bootstrap-icons.min.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AsgardeoProvider
      clientId="8YpRH1zsqxx4YyBl3i_iioDXA6oa"
      baseUrl="https://api.asgardeo.io/t/thiwa"
      scopes="openid profile"
    >
      <App />
    </AsgardeoProvider>
  </StrictMode>
)