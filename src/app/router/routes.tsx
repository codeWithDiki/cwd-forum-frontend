import { MainLayout } from "../layouts/main-layout";
import { HomePage } from "../../features/home/pages";
import { createBrowserRouter } from "react-router"
import { AuthLayout } from "../layouts/auth-layout";
import { LoginPage } from "@/features/auth/pages/login";
import { CategoryIndex } from "@/features/category/pages/category-index";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
  {
    path: "/categories/:slug",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <CategoryIndex />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        index: true,
        element: <LoginPage />
      }
    ]
  }
]);