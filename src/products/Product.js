import React, { useEffect, useState } from 'react'
import Productt from './Productt'
import Navbar from '../Navbar'
import { Button } from 'bootstrap'
import axios from 'axios'

function Product() {

  const[full,setfull]=useState([])

  useEffect(  ()=>{

    axios.get("https://dummyjson.com/products")
    .then( (result)=>{
      setfull(result.data.products)
      console.log(full)
      
    })

  })
 
  return (
    <div>
        <Navbar/>
        
        <br/>
        <br/>
        <br/>
        <br/>

    <div className='container'>
      <div className='row'>

        {
          full.map( (item)=>{

            return(
              <div className='col-md-4 text-center my-3'key={item.id}>

                <img src={item.images[0]} className='w-100'></img>
                <h4>title:{item.title}</h4>
                <h5>category:{item.category}</h5>
                <span className='text-danger'>price:{item.price}</span>

              </div>
            )
          })
        }
      </div>
    </div>
        

    </div>
  )
}

export default Product