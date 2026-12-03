import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ConfigProvider } from "antd";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "Roboto, Arial, sans-serif",
          colorPrimary: "#1E7257",
          borderRadius: 10,
          controlHeight: 44,
        },
      }}
    >
      <App />
    </ConfigProvider>
  </StrictMode>,
);
