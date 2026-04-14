import { Layout } from "@/components/Layout";
import { AreasPage } from "@/pages/AreasPage";
import { CityPage } from "@/pages/CityPage";
import { HomePage } from "@/pages/Home";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const areasRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/areas",
  component: AreasPage,
});

const cityRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/city/$citySlug",
  component: CityPage,
});

const routeTree = rootRoute.addChildren([indexRoute, areasRoute, cityRoute]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
