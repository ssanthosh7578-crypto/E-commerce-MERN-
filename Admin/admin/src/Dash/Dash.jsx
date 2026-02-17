import React from 'react'
import './Dash.css'

const Dash = () => {
  return (
    <div className="dash">
      <h1>Admin Dashboard</h1>
      <p className="subtitle">
        Welcome back! Manage your store easily from here.
      </p>

      {/* Stats */}
      <div className="stats">
        <div className="card">
          <h2>120</h2>
          <p>Total Products</p>
        </div>

        <div className="card">
          <h2>45</h2>
          <p>Total Orders</p>
        </div>

        <div className="card">
          <h2>₹32,500</h2>
          <p>Total Revenue</p>
        </div>
      </div>

      {/* About Project */}
      <div className="about-project">
        <h3>📌 About This Project</h3>
        <p>
          This is a MERN stack e-commerce admin panel where the admin can 
          manage products, monitor orders, and control store settings. 
          It includes features like product upload, image handling, and 
          real-time dashboard statistics.
        </p>
      </div>

      {/* About Developer */}
      <div className="about-me">
        <h3>👨‍💻 About Developer</h3>
        <p>
          I am a MERN Stack Developer building real-world projects to improve 
          my frontend and backend skills. This project is created to practice 
          React, Node.js, Express, and MongoDB with a professional admin panel UI.
        </p>
      </div>
    </div>
  )
}

export default Dash
