import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { BrowserRouter } from 'react-router-dom'

import './index.css'
import { CreateContentProvider } from './Components/component'
import Subscribe from './Components/Subscribe'
import Footer from './Components/Footer'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
 
    <CreateContentProvider>
    <App />
   </CreateContentProvider>
   <Subscribe/>
   <Footer/>
  </BrowserRouter>
)
