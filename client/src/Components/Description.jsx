import React, { useContext } from 'react'
import './Description.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useState } from 'react'
import { useEffect } from 'react'
import { create } from './component'

const Description = ({productId}) => {
  const { isLoggedin } = useContext(create)
  const[review,setReview]=useState("")
  const [rating,setRating]=useState("⭐⭐⭐⭐⭐")
 
  const[ereview,setEreview]=useState("")
  const [erating,setErating]=useState("")
  const [edate,setEdate]=useState("")
  const[ok,setOk]=useState(false)
  
  // Helper function to format date
  const formatDate = (dateInput) => {
    if (!dateInput) return "Date not available";
    try {
      const date = new Date(dateInput);
      if (isNaN(date.getTime())) return "Invalid date";
      return date.toLocaleDateString();
    } catch (error) {
      console.log("Date parsing error:", error);
      return "Date not available";
    }
  }
  const handlesubmit=async(e)=>{
    e.preventDefault();
    if (!isLoggedin) {
      toast.error("Please log in to submit a review");
      return;
    }
    const res=await axios.post( "http://localhost:1000/api/auth/review",{review,rating,productId},{withCredentials:true})
    if(res.data.success){
      toast("Review submitted successfully!")
      setOk(true)
      setErating(rating);
      setEreview(review);
      setEdate(res.data.date);
      
    }else{
      toast("already exists || Failed to submit review. Please try again.")
    }
  }
   useEffect(() => {
    if (!isLoggedin) return;
    
    const fetchReview = async () => {
      try {
        const res = await axios.get(
          `http://localhost:1000/api/auth/existreview?productId=${productId}`,{withCredentials:true})
         
  
        if (res.data.success) {
          const { review, rating , date} = res.data;
          setErating(rating);
          setEreview(review);
          setEdate(date)
          setOk(true)
        } else {
          console.log("No review found");
        }
      } catch (error) {
        console.log("Error:", error.response?.data || error.message);
      }
    };
  
    fetchReview();
  }, [productId, isLoggedin]);
  
  const handleupdate=async()=>{
    try {
      const res=await axios.put( "http://localhost:1000/api/auth/update",{review,rating,productId},{withCredentials:true})
      if(res.data.success){
        toast("Review updated successfully!")
        const { review, rating , date} = res.data;
        setErating(rating);
        setEreview(review);
        setEdate(date)
      }else{
        toast("Failed to update review. Please try again.")
      }
    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  }
const handledelete=async()=>{
  try {
    const res=await axios.delete( "http://localhost:1000/api/auth/delete",{data:{productId},withCredentials:true})
    if(res.data.success){
      toast("Review deleted successfully!")
      setEreview("")
      setErating("")
      setEdate("")
      setOk(false)
    }else{
      toast("Failed to delete review. Please try again.")
    }
  } catch (error) {
    console.log("Error:", error.response?.data || error.message);
  }
  }
  return (
    <div className="product-extra">

  {/* Description */}
  <div className="description">
    <h3>Product Description</h3>
    <p>
      This premium quality product is made from high-grade materials to ensure
      durability and comfort. Perfect for daily use as well as special
      occasions. Designed with modern style and long-lasting fabric.
    </p>
    <ul>
      <li>High quality fabric</li>
      <li>Comfortable fit</li>
      <li>Long lasting color</li>
      <li>Easy to wash & maintain</li>
    </ul>
  </div>

  {/* Reviews */}
  <div className="reviews">
   <form onSubmit={handlesubmit}>
    <input type="text" placeholder="Write your review here..."  onChange={e=>setReview(e.target.value)}/>
    <label htmlFor="rating">Rating:</label>
    <select id="rating" name="rating" onChange={e=>setRating(e.target.value)}>
       <option>⭐⭐⭐⭐⭐</option>
       <option>⭐⭐⭐⭐</option>
       <option>⭐⭐⭐</option>
       <option>⭐⭐</option>
       <option>⭐</option>
    </select>
    {ok ? <button type='button' onClick={handleupdate}>Update Review</button>:<button type='submit'>Submit Review</button>}
   </form>
    {ok && (
          <>
            <h4>{ereview}</h4>
            <h4>{erating}</h4>
            <h4>
              {formatDate(edate)}
              <button onClick={handledelete}>Delete</button>
            </h4>
          </>
        )}

  </div>
</div>

  )
}

export default Description