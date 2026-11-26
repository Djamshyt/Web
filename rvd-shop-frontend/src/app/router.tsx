import { createBrowserRouter } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import CatalogPage from '../pages/CatalogPage';
import ProductPage from '../pages/ProductPage';
import CartPage from '../pages/CartPage';
import LoginPage from '../pages/LoginPage';
import ProfilePage from '../pages/ProfilePage';
import CheckoutPage from '../pages/CheckoutPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/catalog',
    element: <CatalogPage />,
  },
  {
    path: '/product/:id',
    element: <ProductPage />,
  },

  {
    path: '/cart',
    element: <CartPage />,
  },

  { 
    path: '/login', 
    element: <LoginPage /> 
  },

  { 
    path: '/profile', 
    element: <ProfilePage /> 
  },

  { 
    path: '/checkout', 
    element: <CheckoutPage /> 
  },
]);