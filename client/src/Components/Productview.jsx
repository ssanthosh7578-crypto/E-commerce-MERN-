import React from 'react'
import './Productview.css' 
import  star_icon from '../assets/star_icon.png'
import star_dull_icon from '../assets/star_dull_icon.png'
import { useContext } from 'react'
import { create } from './component'
import { useState } from 'react'
const Productview = (props) => {
    const {product}=props;
    const {addcart}=useContext(create)
    
  const [selectedSize, setSelectedSize] = useState("");
  return (
    <div>
        <div className="productview">
            <div className="productview-min-image">
                <img src={product?.image} alt={product?.name} />
                <img src={product?.image} alt={product?.name} />
                <img src={product?.image} alt={product?.name} />
                <img src={product?.image} alt={product?.name} />
            </div>
            <div className="productview-image">
                <img src={product?.image} alt={product?.name} />
            </div>
            <div className="productview-details">
                <h2>{product?.name}</h2>
                <div className="rating">
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_dull_icon} alt="star" /> <span>4.0 (120 reviews)</span>
                  
                </div>
                <p className='new-price'>$:{product?.new_price}</p>
                <p className='old-price'>$:{product?.old_price}</p>
                <div className='size'>
                    <h5>Size:</h5>
                    {["M","S","L","XL","XXL"].map((e,index)=>(
                        <li key={index} onClick={()=>setSelectedSize(e) } value={e}>{e}</li>
                    ))
                    }
                    <p className='p'>Selected Size:<span >{selectedSize}</span> </p>
                </div>
                <button className='add-to-cart' onClick={()=>addcart(product.id)}>Add to Cart</button>
            </div>
        </div>
    </div>
  )
}

export default Productview