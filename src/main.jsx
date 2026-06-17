import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
  Routes,
} from "react-router-dom";
import Users from './pages/Users.js';
import Routes from './pages/Routes.js';

const router = createBrowserRouter([
  {
    path: "",
    element: <Routes/>,

    children: [
      {
        path: "",
        element: <Users />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
