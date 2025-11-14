import './index.css'
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Root/Root';
import About from './Pages/About/About';
import Contact from './Pages/Contact/Contact';
import Home from './Pages/Home/Home';
import ProductDetails from './Components/Shared/ProductDetails';
import CommonPage from './Components/Shared/CommonPage';
import Deal from './Pages/Deals/Deal';
import Shop from './Pages/Shop/Shop';
import Blog from './Pages/Blog/Blog';
import SecondCommon from './Components/Shared/SecondCommon';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
      {
        index: "/",
        element:<Home></Home>
      },
      {
        path:"/About",
        element:<About></About>
      },
      {
        path:"/Contact",
        element:<Contact></Contact>
      },
      {
        path:"/Shop",
        element:<Shop></Shop>
      },
      {
        path:"/Common",
        element:<CommonPage></CommonPage>
      },
      {
        path:"/SecondCommon",
        element:<SecondCommon></SecondCommon>
      },
      {
        path:"/Blog",
        element:<Blog></Blog>
      },
      {
        path:"/Deal",
        element:<Deal></Deal>
      },
      {
        path:"/product/:id",
        element: <ProductDetails></ProductDetails>
      }
    ]
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);

