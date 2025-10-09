import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { LoginProvider } from './context/LoginProvider.jsx';
import counterStore from './redux/store.jsx';
import { Provider } from 'react-redux';


createRoot(document.getElementById('root')).render(
  <StrictMode>
        <BrowserRouter>
        <LoginProvider>
            <Provider store ={counterStore}>
              <App />
            </Provider>
        </LoginProvider>
        </BrowserRouter>

  </StrictMode>,
)
