// import React, { useEffect, useState } from 'react'
// import Item from '../Components/Item'
// import './Home.css'
// import Hero from '../Components/Hero'
// import axios from 'axios'
// import { toast } from 'react-toastify'

// const Home = () => {
//   const [allProducts, setAllProducts] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState(null)

//   // Fetch products from backend API
//   const fetchProducts = async () => {
//     try {
//       setLoading(true)
//       setError(null)
      
//       const response = await axios.get('http://localhost:1000/api/getproducts')
      
//       if (response.data.success && Array.isArray(response.data.products)) {
//         setAllProducts(response.data.products)
//       } else {
//         setError('Failed to fetch products')
//         toast.error('No products available')
//       }
//     } catch (err) {
//       console.error('Error fetching products:', err)
//       setError('Failed to fetch products from server')
//       toast.error('Failed to load products')
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Load products on component mount
//   useEffect(() => {
//     fetchProducts()
//   }, [])

//   // Auto-refresh products every 15 seconds to sync with new admin additions
//   useEffect(() => {
//     const interval = setInterval(() => {
//       fetchProducts()
//     }, 15000)

//     return () => clearInterval(interval)
//   }, [])

//   // Filter products by category for "NEW COLLECTION" section
//   const getCategoryProducts = (category) => {
//     return allProducts.filter(product => product.category === category).slice(0, 4)
//   }

//   const menProducts = getCategoryProducts('men')
//   const womenProducts = getCategoryProducts('women')
//   const kidProducts = getCategoryProducts('kid')
//   const newCollectionProducts = [...menProducts, ...womenProducts, ...kidProducts]

//   // Render products
//   const renderProducts = (products) => {
//     if (!products || products.length === 0) {
//       return <p style={{ gridColumn: '1/-1', textAlign: 'center', padding: '20px' }}>No products available</p>
//     }

//     return products.map(item => (
//       <Item
//         key={item.id}
//         id={item.id}
//         name={item.name}
//         image={item.image}
//         new_price={item.new_price}
//         old_price={item.old_price}
//       />
//     ))
//   }

//   return (
//     <div className="home-container">
//       <Hero />

//       {error && !loading && (
//         <div style={{ color: 'red', padding: '10px', textAlign: 'center' }}>
//           {error}
//         </div>
//       )}

//       <h2 className='head'>TRENDING ITEMS</h2>
//       <div className="home-products">
//         {loading && allProducts.length === 0 ? (
//           <p style={{ gridColumn: '1/-1', textAlign: 'center', padding: '20px' }}>Loading products...</p>
//         ) : (
//           renderProducts(allProducts)
//         )}
//       </div>

//       {newCollectionProducts.length > 0 && (
//         <>
//           <h2 className='head'>NEW COLLECTION</h2>
//           <div className="home-products">
//             {renderProducts(newCollectionProducts)}
//           </div>
//         </>
//       )}
//     </div>
//   )
// }

// export default Home

import React, { useEffect, useState } from 'react'
import Item from '../Components/Item'
import Hero from '../Components/Hero'
import './Home.css'
import axios from 'axios'
import { toast } from 'react-toastify'

const Home = () => {

  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchProducts = async () => {
    try {
      setLoading(true)

      const res = await axios.get('http://localhost:1000/api/getproducts')

      if (res.data.success) {
        setAllProducts(res.data.products)
      } else {
        toast.error("No products found")
      }

    } catch (error) {
      console.log(error)
      toast.error("Server error")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()

    const interval = setInterval(() => {
      fetchProducts()
    }, 15000)

    return () => clearInterval(interval)
  }, [])

  const getCategoryProducts = (category) => {
    return allProducts.filter(item => item.category === category).slice(0,4)
  }

  const men = getCategoryProducts('men')
  const women = getCategoryProducts('women')
  const kid = getCategoryProducts('kid')

  const newCollection = [...men, ...women, ...kid]

  return (
    <div className="home-container">

      <Hero />

      <h2 className='head'>TRENDING ITEMS</h2>

      <div className="home-products">
        {loading ? (
          <p>Loading...</p>
        ) : (
          allProducts.map(item => (
            <Item
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        )}
      </div>

      {newCollection.length > 0 && (
        <>
          <h2 className='head'>NEW COLLECTION</h2>
          <div className="home-products">
            {newCollection.map(item => (
              <Item
                key={item.id}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            ))}
          </div>
        </>
      )}

    </div>
  )
}

export default Home
