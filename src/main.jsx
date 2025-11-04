import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import HomeLayout from './Layouts/HomeLayout';
import CategoryNews from './Pages/CategoryNews';
import AuthLayout from './Layouts/AuthLayout';
import Login from './Pages/Login';
import Register from './Pages/Register';
import AuthProvider from './providers/AuthProvider';
import NewsDetails from './Pages/NewsDetails';
import PrivateRoutes from './routes/PrivateRoutes';

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        path: "",
        element: <Navigate to={"/category/01"}></Navigate>,
      },
      {
        path:"/category/:id",
        element: <CategoryNews></CategoryNews>,
        loader: ({params}) =>
          fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`),
      },
    ]
  },
  {
    path: "/news/:id",
    element: 
    <PrivateRoutes>
      <NewsDetails></NewsDetails>
    </PrivateRoutes>,
    loader: ({params}) =>fetch(`https://openapi.programming-hero.com/api/news/${params.id}`),
  },
  {
    path: "auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login> ,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "*",
    element: <h1 className='flex justify-center items-center text-6xl font-bold my-16'>Error: Page Not Found</h1>  
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
        <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
