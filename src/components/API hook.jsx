import React from "react";
import {  useEffect, useState } from "react";
 
const API = () => {
 
const url =  "https://fakestoreapi.com/products"
const[data, setData] = useState([])
const[loading, setLoading] = useState(true)
 
 
const fetchData = async()=>{
  try {
    const response = await fetch(url)
    const jsonData = await response.json()
    setData(jsonData)
    setLoading(false)
  } catch (error) {
    console.log(error)
  }
}
 
 
useEffect(()=>{
  fetchData()
 
 
},[])
 

 
  return (
 
    <>
      <h1>
 
        { loading ? "loading.."  : "Data fetched"}

      </h1>

      {
         data.map((item)=>{
         const{ id, title, price, description, image} = item
 
         return (
            <div key={id} style={{
              
              border: "1px  solid black",
              margin: "20px",
              padding: "20px",
              width: "300px"
            }}>

              <h3>ID: {id}</h3>

              <img 
                src={image} 
                alt={image}
                style={{ width: "150px", height: "150px", objectFit: "contain" }}
              />

              <h2>{title}</h2>

              <h4>Price: ₹ {price}</h4>

              <p>{description}</p>

            </div>
          )

        })
 
      }  
   
    </>
  );
};
 
export default API;