import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import AllCrops from "../pages/AllCrops/AllCrops";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import CropDetails from "../pages/CropDetails/CropDetails";
import AddCrop from "../pages/Dashboard/AddCrop";
import MyPosts from "../pages/Dashboard/MyPosts";
import MyInterests from "../pages/Dashboard/MyInterests";
import Profile from "../pages/Dashboard/Profile";
import NotFound from "../pages/Error/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/all-crops", element: <AllCrops /> },
      { path: "/crop/:id", element: <CropDetails /> },

      // auth
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },

      // private routes (we will protect later)
      { path: "/profile", element: <Profile /> },
      { path: "/add-crop", element: <AddCrop /> },
      { path: "/my-posts", element: <MyPosts /> },
      { path: "/my-interests", element: <MyInterests /> },
    ],
  },
]);
