import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
// import App from "./App.tsx";
import { router } from "./app/router";
import { RouterProvider } from "react-router-dom";
import { Providers } from "./app/providers";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App /> */}
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  </StrictMode>,
);
