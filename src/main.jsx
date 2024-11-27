import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import './styles/index.css'
import { UserProvider } from './components/UserProvider.jsx'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
  <UserProvider>
    <App />
    <ToastContainer />
  </UserProvider>,
)
