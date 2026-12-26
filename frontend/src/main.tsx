import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./gaya/huruf.css";
import "./gaya/variabel.css";
import "./gaya/dasar.css";
import { Katalog } from "./halaman/Katalog.tsx";
import { Main } from "./halaman/Main.tsx";
import { Riwayat } from "./halaman/Riwayat.tsx";
import { TidakDitemukan } from "./halaman/TidakDitemukan.tsx";
import { Kerangka } from "./komponen/Kerangka.tsx";

const router = createBrowserRouter([
  {
    element: <Kerangka />,
    children: [
      { path: "/", element: <Katalog /> },
      { path: "/main/:slug", element: <Main /> },
      { path: "/riwayat", element: <Riwayat /> },
      { path: "*", element: <TidakDitemukan /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
