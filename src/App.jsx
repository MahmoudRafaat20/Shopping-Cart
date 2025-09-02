import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "@fortawesome/fontawesome-free/css/all.min.css";
import './App.css'
import Register from './Compoents/Register/Register'
import Header from './Compoents/Header/Header'
import Login from './Compoents/Login/Login'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MasterLayout from './Compoents/MasterLayout/MasterLayout'
import ProductsPage from './Compoents/ProductsPage/ProductsPage'
import CartProducts from './Compoents/CartProducts/CartProducts';



function App() {
  let routes = createBrowserRouter([{
    path: '/', element: <MasterLayout />,
    children: [
      { index: true, element: <ProductsPage /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'products', element: <ProductsPage /> },
      {path:'cart',element:<CartProducts/>}
    ]
  }])

  return (
    <>

      <RouterProvider router={routes}></RouterProvider>
      
    </>
  )
}

export default App
