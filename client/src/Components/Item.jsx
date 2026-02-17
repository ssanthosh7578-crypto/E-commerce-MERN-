import React from 'react'
import './Item.css'
import { Link } from 'react-router-dom'

const Item = (props) => {
  return (
    <div className='item'>
        <Link to={`/product/${props.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>  <img  className='item img' src={props.image} alt={props.name} /></Link>    
        <p className='item-name'>{props.name}</p>
        <div className="item-price">
          <p className='new-price'>$:{props.new_price}</p>
          <p className='old-price'>$:{props.old_price}</p>
        </div>
    </div>
  )
}
export default Item