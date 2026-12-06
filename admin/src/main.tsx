import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
// import App from "./App.tsx";
import { router } from "./app/router";
import { RouterProvider } from "react-router-dom";
import { Providers } from "./app/providers";
import { setUnauthorizedHandler } from "./services/apiClient";

setUnauthorizedHandler(() => {
  void router.navigate("/login", { replace: true });
});

async function enableMocking() {
  if (!import.meta.env.DEV || import.meta.env.VITE_USE_MOCK !== "true") return;

  const { startMockWorker } = await import("./services/mocks/browser");
  await startMockWorker();
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      {/* <App /> */}
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </StrictMode>,
  );
});
