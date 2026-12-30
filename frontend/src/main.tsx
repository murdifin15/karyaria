import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./gaya/huruf.css";
import "./gaya/variabel.css";
import "./gaya/dasar.css";
import { Info } from "./halaman/Info.tsx";
import { Katalog } from "./halaman/Katalog.tsx";
import { Main } from "./halaman/Main.tsx";
import { Riwayat } from "./halaman/Riwayat.tsx";
import { TidakDitemukan } from "./halaman/TidakDitemukan.tsx";
import { SEMUA_JENIS } from "./karya.ts";
import { Kerangka } from "./komponen/Kerangka.tsx";

const router = createBrowserRouter([
  {
    element: <Kerangka />,
    children: [
      { path: "/", element: <Katalog /> },
      ...SEMUA_JENIS.map((jenis) => ({ path: `/${jenis}`, element: <Katalog jenis={jenis} /> })),
      { path: "/karya/:slug", element: <Info /> },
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
