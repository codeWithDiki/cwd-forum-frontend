import { MainLayout } from "../layouts/main-layout";
import { HomePage } from "../../features/home/pages";
import { createBrowserRouter } from "react-router"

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
]);