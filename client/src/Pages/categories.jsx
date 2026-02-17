import React, { useContext } from 'react'
import Item from '../Components/Item'
import { create } from '../Components/component'
import './Categories.css'

const Categories = (props) => {
  const { all_products } = useContext(create)

  return (
    <div className="category-container">

      <img src={props.banner} alt="category banner" className="category-banner" />

      <div className="category-header">
        <p>Showing 1-12 <span>out of 36 products</span></p>
        <span className="sort-text">Sort by: Price</span>
      </div>

      <div className="category-products">
        {all_products.map((item) => {
          if (item.category === props.category) {
            return (
              <Item
                key={item.id}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            )
          }
          return null
        })}
      </div>

    </div>
  )
}

export default Categories
