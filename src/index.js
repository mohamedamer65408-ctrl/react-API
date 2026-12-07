import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import ReactDOM from 'react-dom/client';
import { createBrowserRouter,RouterContextProvider, RouterProvider } from 'react-router';
import App from './App';
import Product from './products/Product';
import Details from './products/Details';
import { APIdata } from './APIdata';
import Cartpage from './Cart/Cartpage';

const link_page=createBrowserRouter(

    [
        {
            path:"/",
            element:<App/>
        },
        {
            path:"products",
            element:<Product/>
        },{
            path:"details/:id",
            element:<Details/>
        },
        {
            path:"cart",
            element:<Cartpage/>
        }
    ]
)
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(


    <APIdata>

        <RouterProvider router={link_page} />
    </APIdata>

 
  
);



