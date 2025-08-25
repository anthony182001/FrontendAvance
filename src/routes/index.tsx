import React from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../features/home/Home";

// Opcional: componente de error
function ErrorPage() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">404 - Página no encontrada</h1>
      <p>Lo sentimos, la página que buscas no existe.</p>
    </div>
  );
}

const router = createBrowserRouter([
  { path: "/", element: <Home />, errorElement: <ErrorPage /> },
]);

export default function Routes() {
  return <RouterProvider router={router} />;
}
