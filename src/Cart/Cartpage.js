
import React from 'react'
import Navbar from '../Navbar'
import { CartProvider, useCart } from 'react-use-cart'
import { NavLink } from 'react-router'

function Cart() {
  const { items,updateItemQuantity,removeItem,totalItems,totalUniqueItems,cartTotal,emptyCart,isEmpty } = useCart()


  if(isEmpty){
    return(
      <div className='row text-center'>

      <div className='col-md-7 m-auto'>
      <h2 >Your Cart Is Empty</h2>
      <img src='/img/cart.png' width='200px'></img>
      </div>
      <div className='col-md-7 m-auto'>

      <NavLink to='/products' className='btn btn-primary form-control '>Go To shoping</NavLink>
      </div>

      </div>
    )
  }

  return(
    <div>

      <div className='container'>

        <div className='row'>

          <div className='col-md-10 m-auto text-center'>

            <h1>Your products({totalUniqueItems})

            <button className='btn btn-danger 'onClick={()=>emptyCart()}>delate all</button>
            </h1>
            <table className='table table-dark text-center'>

             <thead>

                <tr>
                  <th>Image</th>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>T-Price</th>
                  <th>Operation</th>
                </tr>

              </thead>

              <tbody>
                {
                  items.map((result)=>{
                    return(
                    <tr>
                      <td>
                        <img src={result.images[0]} className='w-100'style={{height:'100px'}}></img>
                      </td>
                      <td>{result.id}</td>
                      <td>{result.title}</td>
                      <td>{result.quantity}</td>
                      <td>{result.price}$</td>
                      <td>{result.price*result.quantity}$</td>
                      <td>
                        <button className='btn btn-warning' onClick={()=>updateItemQuantity(result.id,result.quantity-1)}>-</button>
                        <button className='btn btn-success mx-1' onClick={()=>updateItemQuantity(result.id,result.quantity+1)}>+</button>
                        <button className='btn btn-danger' onClick={()=>removeItem(result.id)}>&times;</button>
                        
                      </td>
                    </tr>
                    )
                  })
                }
              </tbody>

              <tfoot>
                <tr>
                  <td>------</td>
                  <td>------</td>
                  <td>------</td>
                  <td>{totalItems}</td>
                  <td>------</td>
                  <td>{cartTotal}</td>
                  <td><NavLink to='/products' className='btn btn-primary form-control'>continue shoping</NavLink></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  )



}

function Cartpage() {
  return (
    <CartProvider>

      <Navbar />
      <br/>
      <br/>
      <br/>
      <br/>
      <Cart />

    </CartProvider>
  )
}

export default Cartpage