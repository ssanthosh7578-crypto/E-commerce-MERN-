import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrum from '../Components/Breadcrum';
import { create } from '../Components/component';
import Productview from '../Components/Productview';
import Description from '../Components/Description';

const ProductDetails = () => {
    const {all_products}=useContext(create);
    const {id}=useParams();
    const product=all_products?.find(e=>e.id===Number(id))
    
  return (
    <div>
        <Breadcrum product={product}/>
        <Productview product={product}/>
        <Description productId={product?.id}/>
    </div>
  )
}

export default ProductDetails