import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../Sidebar/Sidebar'
import './AdminLayout.css'

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <Sidebar />
      <main className="admin-main">
        <div className="main-inner">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout
