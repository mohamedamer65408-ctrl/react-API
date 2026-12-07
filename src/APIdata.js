import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'

const apidata=createContext()


function APIdata({children}) {

  const [text,settext]=useState([])
  useEffect(()=>{
    axios.get('https://dummyjson.com/products')
    .then((result)=>{
      settext(result.data.products)
    },[])
  })
    
  return (
    <apidata.Provider value={text}>

      {children}

    </apidata.Provider>
  )
}

export  {APIdata,apidata}