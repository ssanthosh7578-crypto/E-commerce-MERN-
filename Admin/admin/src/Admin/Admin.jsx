import React from 'react'
import './Admin.css'
import { Route,Routes } from 'react-router-dom'
import Products from '../Products/Products'
import Setting from '../Setting/Setting'
import AdminLayout from '../AdminLayout/AdminLayout'
import Dash from '../Dash/Dash'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Admin = () => {
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route element={<AdminLayout/>}>
          <Route path='/' element={<Dash/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/settings' element={<Setting/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default Admin