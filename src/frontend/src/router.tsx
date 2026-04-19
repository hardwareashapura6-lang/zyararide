import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-load all page components
const StartScreen = lazy(() => import("./pages/StartScreen"));
const BookingScreen = lazy(() => import("./pages/BookingScreen"));
const DriverDashboard = lazy(() => import("./pages/DriverDashboard"));
const RideRequest = lazy(() => import("./pages/RideRequest"));
const ActiveNavigation = lazy(() => import("./pages/ActiveNavigation"));
const BookingConfirm = lazy(() => import("./pages/BookingConfirm"));
const TripReceipt = lazy(() => import("./pages/TripReceipt"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

const startRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: StartScreen,
});

const bookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/booking",
  component: BookingScreen,
});

const driverDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/driver-dashboard",
  component: DriverDashboard,
});

const rideRequestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ride-request",
  component: RideRequest,
});

const activeNavigationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/active-navigation",
  component: ActiveNavigation,
});

const bookingConfirmRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/booking-confirm",
  component: BookingConfirm,
});

const tripReceiptRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/trip-receipt",
  component: TripReceipt,
});

const routeTree = rootRoute.addChildren([
  startRoute,
  bookingRoute,
  driverDashboardRoute,
  rideRequestRoute,
  activeNavigationRoute,
  bookingConfirmRoute,
  tripReceiptRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
