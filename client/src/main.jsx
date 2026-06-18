import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NoteCcontext from './Context/NoteCcontext.jsx'
import AuthContext from './Context/AuthContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContext>
    <NoteCcontext>
     <App/>
    </NoteCcontext>
    </AuthContext>
  </StrictMode>,
)
