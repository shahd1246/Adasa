import React from 'react'
import Navbar from './Navbar/Navbar';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Layout/Layout';
import Home from './Home/Home';
import Blog from './Blog/Blog';
import BlogDetails from './BlogDetails/BlogDetails';
import Error from './Error/Error';

export default function App() {
const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "blog", element: <Blog /> },
      { path: "details/:id", element: <BlogDetails /> },
      { path: "*", element: <Error /> },
    ],
  },
]);



  return (
    <div>
     <RouterProvider router={router}/>
    </div>
  );
}
