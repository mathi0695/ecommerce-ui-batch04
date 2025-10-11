import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { LoginProvider } from './context/LoginProvider.jsx';
import counterStore from './redux/counter/store.jsx';
import { Provider } from 'react-redux';
import cartStore from './redux/cart/store.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
        <BrowserRouter>
        <LoginProvider>
            <Provider store ={counterStore}>
              <Provider store={cartStore}>
              <App />
              </Provider>
            </Provider>
        </LoginProvider>
        </BrowserRouter>

  </StrictMode>,
)
