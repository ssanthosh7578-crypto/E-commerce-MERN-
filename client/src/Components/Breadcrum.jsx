import React from 'react'
import './Breadcrum.css'
import Breadcrum_arrow from '../assets/breadcrum_arrow.png'
import { useNavigate } from 'react-router-dom'
const Breadcrum = (props) => {
    const Navigate=useNavigate();
    const {product}=props;
  return (
    <div className="breadcrum">
  <h4>
    <span onClick={()=>Navigate('/')}>Home</span>
    <img src={Breadcrum_arrow} className="breadcrum-arrow" />
    <span onClick={()=>Navigate('/')}>Shop</span>
    <img src={Breadcrum_arrow} className="breadcrum-arrow" />
    <span>{product?.category}</span>
    <img src={Breadcrum_arrow} className="breadcrum-arrow" />
    <span>{product?.name}</span>
  </h4>
</div>
  )
}

export default Breadcrum