import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from '../App.jsx';
import Home from '../pages/Home.jsx';
import Shop from '../pages/Shop.jsx';
import ProductDetails from '../pages/ProductDetails.jsx';
import Cart from '../pages/Cart.jsx';
import Profile from '../pages/Profile.jsx';
import Search from '../pages/Search.jsx';
import Contact from '../pages/Contact.jsx';
import Login from '../pages/Login.jsx';
import Checkout from '../pages/Checkout.jsx';
import Payment from '../pages/Payment.jsx';
import OrderSummary from '../pages/OrderSummary.jsx';
import PrivateRoute from './PrivateRoute.jsx';

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: <Home /> },
        { path: 'shop', element: <Shop /> },
        { path: 'shop/:id', element: <ProductDetails /> },
        { path: 'cart', element: <PrivateRoute><Cart /></PrivateRoute> },
        { path: 'checkout', element: <PrivateRoute><Checkout /></PrivateRoute> },
        { path: 'payment', element: <PrivateRoute><Payment /></PrivateRoute> },
        { path: 'order-summary', element: <PrivateRoute><OrderSummary /></PrivateRoute> },
        { path: 'profile', element: <PrivateRoute><Profile /></PrivateRoute> },
        { path: 'search', element: <Search /> },
        { path: 'contact', element: <Contact /> },
        { path: 'login', element: <Login /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL || '/' }
);

export default router;