import React from "react";
import ReactDOM from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Dogs from "./Dogs.jsx";
import Events from "./Events.jsx";
import Home from "./Home.jsx";
import Horses from "./Horses.jsx";
import PageNotFound from "./assets/components/Utils/PageNotFound.jsx";
import PolicyPrivacy from "./assets/components/Utils/PolicyPrivacy.jsx";
import Regulations from "./assets/components/Utils/Regulations.jsx";
import "./index.css";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <PageNotFound />,
  },
  {
    path: "/oferta-psy",
    element: <Dogs />,
    errorElement: <PageNotFound />,
  },
  {
    path: "/oferta-konie",
    element: <Horses />,
    errorElement: <PageNotFound />,
  },
  {
    path: "/oferta-wydarzenia",
    element: <Events />,
    errorElement: <PageNotFound />,
  },
  {
    path: "/Polityka-Prywatności",
    element: <PolicyPrivacy />,
    errorElement: <PageNotFound />,
  },
  {
    path: "/Regulamin-Sesji",
    element: <Regulations />,
    errorElement: <PageNotFound />,
  },
  {
    errorElement: <PageNotFound />,
  },
]);

// Per-route <title> and canonical URL, so search engines don't treat every subpage as a copy of the home page
const SITE_URL = "https://patrycjadfotografia.pl";
const SITE_NAME = "Patrycja Dawid Fotografia";
const PAGE_TITLES = {
  "/oferta-psy": "Oferta – psy",
  "/oferta-konie": "Oferta – konie",
  "/oferta-wydarzenia": "Oferta – wydarzenia",
  "/Polityka-Prywatności": "Polityka prywatności",
  "/Regulamin-Sesji": "Regulamin sesji",
};

function applyRouteMeta(pathname) {
  const path = decodeURI(pathname).replace(/\/+$/, "") || "/";
  const known = path === "/" || path in PAGE_TITLES;
  document.title = PAGE_TITLES[path] ? `${PAGE_TITLES[path]} | ${SITE_NAME}` : SITE_NAME;

  const url = SITE_URL + encodeURI(path === "/" ? "/" : path);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = url;
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = url;

  // Unknown paths render the 404 component: keep them out of the index
  let robots = document.querySelector('meta[name="robots"]');
  if (!known) {
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = "noindex";
  } else if (robots) {
    robots.remove();
  }
}

applyRouteMeta(window.location.pathname);
router.subscribe((state) => applyRouteMeta(state.location.pathname));

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
