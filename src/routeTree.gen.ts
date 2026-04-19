import {
  createRouter,
  createRoute,
  createRootRoute,
  Outlet,
} from "@tanstack/react-router";
import { createElement } from "react";
import { DashboardLayout } from "./components";
import ProductListPage from "./pages/ProductListPage";
import SendItemPage from "./pages/SendItemPage";
import ViewItem from "./pages/ViewItem";

const rootRoute = createRootRoute({
  component: () =>
    createElement(DashboardLayout, null, createElement(Outlet, null)),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => null,
});

const productListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/product-list",
  component: ProductListPage,
});

const sendItemRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/send-item",
  component: SendItemPage,
});

const viewItemRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/view-item",
  component: ViewItem,
});

const routeTree = rootRoute.addChildren([indexRoute, productListRoute, sendItemRoute, viewItemRoute]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
