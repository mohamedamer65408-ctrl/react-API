import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import ReactDOM from 'react-dom/client';
import { createBrowserRouter,RouterContextProvider, RouterProvider } from 'react-router';
import App from './App';
import Product from './products/Product';

const link_page=createBrowserRouter(

    [
        {
            path:"/",
            element:<App/>
        },
        {
            path:"products",
            element:<Product/>
        }
    ]
)
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

    <RouterProvider router={link_page} />
 
  
);



