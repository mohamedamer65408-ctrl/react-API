
import React from 'react'

function Cart({ alldata }) {
    return (
        <div className=' container'>

            <div className="row">

            {

                alldata.map(function(turn){



                    if (turn.id > 2) {
                        return (

                                    <div className="col-md-4 text-center" key={turn.id}>
    
                                        <h1>{turn.id}</h1>
                                        <h3>{turn.name}</h3>
                                        <p> {turn.brand}</p>
                                        <span >{turn.price}</span>
                                        <br />
                                        <span >rating:{turn.rating}</span>
    
                                        <h5>color:{turn.color}</h5>
                                        <hr />
    
    
                                    </div>
    
                        )
    
                    }
                    else if (turn.id == 2) {
                        return (
                            <div className='.container text-center my-5' key={turn.id}>
                                <h4>not found</h4>
                            </div>
                        )
                    }
                    else {
                        return (
                            <div className=' .container text-center my-3'key={turn.id}>
                                <h4>welcome in Wireless Headphones</h4>
                            </div>
                        )
                    }

                })

            }

            </div>


        </div>
    )
}

export default Cart