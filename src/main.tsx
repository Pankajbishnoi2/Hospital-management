// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'
// import { ContextProvider } from './store/context/ContextProvider.tsx'

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store/store.ts'


createRoot(document.getElementById('root')!).render(
  <BrowserRouter>

    <>
    <Provider store={store}>
      <App />
      <ToastContainer position="top-right" autoClose={2000} />
      </Provider>
    </>

  </BrowserRouter>
)
