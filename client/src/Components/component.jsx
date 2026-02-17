import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import all_products from "../assets/all_product.js";
export const create = createContext();
const getdefaultcart=()=>{
  let cart={}
  for(let i=0;i<all_products.length+1;i++){
    cart[i]=0
  }
  return cart;
}
export const CreateContentProvider = (props) => { 
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);
  const [cart,setCart]=useState(getdefaultcart())
  const [apiProducts, setApiProducts] = useState([])

  const handleuser = async () => {
    try {
      const res = await axios.get(
        "http://localhost:1000/api/auth/me",
        { withCredentials: true }
      );

      if (res.data.success) {
        setUserData(res.data.user);
        setIsLoggedin(true);
      } else {
        toast("No data");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message || "Error fetching user");
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:1000/api/getproducts");
      if(res.data.success && res.data.products){
        setApiProducts(res.data.products);
      }
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  }

  useEffect(() => {
    fetchProducts();
    // Refresh products every 10 seconds to sync with admin additions
    const interval = setInterval(fetchProducts, 10000);
    return () => clearInterval(interval);
  }, [])

 const addcart=(productId)=>{
  setCart((prev)=>({...prev,[productId]:(prev[productId]+1)}))
 }
 const removecart=(productId)=>{
  setCart((prev)=>({...prev,[productId]:(prev[productId]-1)}))
 }
 
  //🔥 Auto run on page refresh


  const value = {
    handleuser,
    setUserData,
    userData,
    isLoggedin,
    setIsLoggedin,
    all_products: apiProducts.length > 0 ? apiProducts : all_products,
    addcart,
    removecart,
    cart,
    fetchProducts
  };

  return (
    <create.Provider value={value}>
      {props.children}
    </create.Provider>
  );
};
