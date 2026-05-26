import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { CookiesProvider } from 'react-cookie'
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css"
import "../node_modules/bootstrap/dist/css/bootstrap.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js"
// import App from './App.jsx'
import router from '../router/router.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <CookiesProvider>
      <RouterProvider router={router}/>
  </CookiesProvider>
  </StrictMode>
)
