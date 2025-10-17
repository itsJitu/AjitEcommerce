import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import './App.css'

import CartPage from './Component/CartPage';
import First from './Component/First';
import Home from './Component/Home';
import NotFoundPage from './Component/NotFoundPage';
import OrderConfirmationPage from './Component/OrderConfirmationPage';
import ProductPage from './Component/ProductPage';
import ProductsPage from './Component/ProductsPage';
import CheckoutPage from './Component/CheckoutPage';


const router = createBrowserRouter([
  {
    path: '/',
    element : <First />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'true',
        element: <ProductsPage />
      },
      {
        path: 'true',
        element: <ProductPage />
      },
      {
        path: 'true',
        element: <CartPage />
      },
      {
        path: 'true',
        element: <OrderConfirmationPage />
      },
      {
        path: 'true',
        element: <NotFoundPage />
      },
      {
        path:'true',
        element:<CheckoutPage />
      }
    ]
  }
])

function App() {


  return <RouterProvider router={router} />
}

export default App
