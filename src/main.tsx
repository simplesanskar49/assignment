import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { Provider } from "react-redux";
import { ConfigProvider } from "antd";
import { router } from "./routeTree.gen";
import { store } from "./store";
import "./styles/global.css";
import { tokens } from "./styles/tokens";

const antdTheme = {
  token: {
    colorPrimary: tokens.color.accent,
    borderRadius: 8,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ConfigProvider theme={antdTheme}>
        <RouterProvider router={router} />
      </ConfigProvider>
    </Provider>
  </React.StrictMode>
);
