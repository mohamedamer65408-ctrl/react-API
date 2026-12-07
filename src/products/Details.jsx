import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../Navbar'
import { useParams } from 'react-router'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { NavLink } from 'react-router'
import { apidata } from '../APIdata'

function Details() {

  const {id}=useParams()
  const data_api=useContext(apidata)

  return (
    <div>

      <Navbar/>

      <div className='container'> 

            {
              data_api.length==0?null:(

        <div className='row d-flex justify-content-center align-items-center'>

          <div className='col-md-6'>

            <img src={data_api[id-1].images[0]} className='w-100'></img>

          </div>

          <div className='col-md-6'>

                  <h4><span className='text-primary me-1'>title:</span>{data_api[id-1].title}</h4>
                  <h5><span className='text-primary me-1'>category:</span>{data_api[id-1].category}</h5>
                  <h6><span className='text-primary me-1'>shippingInformation:</span>{data_api[id-1].shippingInformation}</h6>
                  <h6><span className='text-primary me-1'>discountPercentage:</span>{data_api[id-1].discountPercentage}%</h6>
                  <h5><span className='text-primary me-1'>brand:</span>{data_api[id-1].brand}</h5>
                  <span><span className='text-primary me-1'>price:</span>{data_api[id-1].price}</span>
                  <h5><span className='text-primary me-1'>stock:</span>{data_api[id-1].stock}</h5>
                  {/* <NavLink to={`/details/${data_api[id-1].id}`} className='btn btn-dark form-control my-3'><i class="fa-solid fa-eye"></i>details</NavLink> */}
          </div>
        </div>
                
              )

            }
      </div>


    </div>
  )
}

export default Details






























// import React from 'react'
// import Navbar from '../Navbar'
// import  { useEffect, useState } from 'react'
// import axios from 'axios'
// import {NavLink, useParams } from 'react-router'

// function Details() {

//   const {detai_id}=useParams()
//   const [full, setfull] = useState([])

//   useEffect(() => {

//     axios.get("https://dummyjson.com/products")
//       .then((result) => {
//         setfull(result.data.products)

//       },[])
//   })

//   return (
//     <div>

//       <Navbar/>
//       <div className='container'>

//         <div className='row'>

//           <div className='col-md-6'>

//             {
//               full.length==0?null:(
//                 <img src={full[detai_id-1].images[0]}></img>
//               )
//             }

   

//           </div>
//         </div>
//       </div>


//     </div>
//   )
// }

// export default Details