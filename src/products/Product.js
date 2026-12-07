import React, { useContext, useEffect, useState } from 'react'
import Productt from './Details'
import Navbar from '../Navbar'
import { Button } from 'bootstrap'
import axios from 'axios'
import { NavLink } from 'react-router'
import { getValue } from '@testing-library/user-event/dist/utils'
import { apidata } from '../APIdata'
import { CartProvider, useCart } from 'react-use-cart'


function Page() {

  const [search, setsearch] = useState(0)
  const {addItem}=useCart()


  const getvalue = (event) => {
    setsearch(event.target.value)
    // setsearch(document.querySelector("#valueinput").value) //if you want use button
  }

  const data_api = useContext(apidata)

  return (
    <div>

      <div className='container'>
        <div className='row'>
          <div className='col-md-10 m-auto'>
            <input type='text' id='valueinput' onChange={getvalue} className='form-control' placeholder='Search....'></input>
            {/* <button onClick={getvalue}>click</button>   */}
          </div>

          {
            data_api.map((item) => {

              return search == 0 ? (

                <div className='col-md-4 text-center my-3' key={item.id}>

                  <img src={item.images[0]} className='w-100'></img>
                  <h4>title:{item.title}</h4>
                  <h5>category:{item.category}</h5>
                  <span className='text-danger'>price:{item.price}</span>
                  <NavLink to={`/details/${item.id}`} className='btn btn-dark form-control my-3'><i class="fa-solid fa-eye"></i>details</NavLink>
                  <button className='btn btn-dark form-control my-1' onClick={() =>addItem(item)}>add to cart</button>

                </div>

              ) : item.id == search || item.title.toLowerCase().includes(search.toLowerCase()) ? (

                <div className='col-md-4 text-center my-3' key={item.id}>

                  <img src={item.images[0]} className='w-100'></img>
                  <h4>title:{item.title}</h4>
                  <h5>category:{item.category}</h5>
                  <span className='text-danger'>price:{item.price}</span>
                  <NavLink to={`/details/${item.id}`} className='btn btn-dark form-control my-3'><i class="fa-solid fa-eye"></i>details</NavLink>

                </div>

              ) : null

            })
          }
        </div>
      </div>


    </div>
  )

}

function Product() {




  return (
    <CartProvider>
      <Navbar />

      <br />
      <br />
      <br />
      <br />
      <Page/>




    </CartProvider>
  )
}

export default Product