import {Route,Routes} from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import men_banner from './assets/banner_mens.png'
import kids_banner from './assets/banner_kids.png'
import women_banner from './assets/banner_women.png'
import Categories from './Pages/categories.jsx';
import Navbar from './Components/Navbar.jsx';
import ProductDetails from './Pages/ProductDetails.jsx';
import Cart from './Pages/Cart.jsx';
function App() {

  return (
    <div>
    
      <ToastContainer/>
      <Routes>
        <Route element={<Navbar/>}>
        <Route path='/' element={<Home/>}/>
        <Route path='/men' element={<Categories category='men' banner={men_banner}/>}/>
        <Route path='/kid' element={<Categories category='kid' banner={kids_banner}/>}/>
        <Route path='/women' element={<Categories category='women' banner={women_banner}/>}/>
        <Route path='/product/:id' element={<ProductDetails/>}/>
        </Route>
        <Route path='/cart' element={<Cart/>}/>
         <Route path='/login' element={<Login/>}/>
      </Routes>
    </div>
  )
}

export default App
