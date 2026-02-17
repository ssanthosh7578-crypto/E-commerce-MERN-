import React, { useEffect, useState } from 'react'
import './Products.css'
import { toast } from 'react-toastify';
import axios from 'axios';
const Products = () => {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')
  const [file, setFile] = useState(null)
  const [fileName, setFileName] = useState('')
  
  const handleFile = (e) => {
    const selectedFile = e.target.files[0]
    setFile(selectedFile)
    setFileName(selectedFile ? selectedFile.name : '')
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData =new FormData()
    formData.append("name",name)
    formData.append("price",price)
    formData.append("category",category)
    if(file){
      formData.append("image",file)
    }
    try {
      const res=await axios.post('http://localhost:1000/api/admin/products', formData,{withCredentials:true})
      if(res.data.success){
        toast('Product added successfully')
        setName('')
        setPrice('')
        setCategory('')
        setFileName('')
      }else{
        toast('Failed to add product')
      }
    } catch (error) {
      toast('Failed to add product')
    }
  }
  
  
  return (
    <div className="products-page">
      {/* Floating background icon */}
      <div className="bg-float"></div>

      {/* Product Form */}
      <form className="product-card" onSubmit={handleSubmit}>
        <h2 className="product-title">Add New Product</h2>

        <label className="field">
          <span className="label">Product Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="e.g. Classic White T-Shirt"
            required
          />
        </label>

        <label className="field">
          <span className="label">Price</span>
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            type="number"
            step="0.01"
            placeholder="0.00"
            required
          />
        </label>

        <label className="field">
          <span className="label">Category</span>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            type="text"
            placeholder="e.g. Apparel"
          />
        </label>

        <label className="field file-field">
          <span className="label">Image</span>
          <input type="file" onChange={handleFile} name='image'/>
          <small className="file-name">{fileName || 'No file chosen'}</small>
        </label>

        <div className="actions">
          <button type="submit" className="btn primary">Add Product</button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setName('')
              setPrice('')
              setCategory('')
              setFileName('')
              setFile(null)
            }}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}

export default Products
