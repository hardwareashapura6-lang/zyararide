import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type {
  AppState,
  LocationPoint,
  PaymentMethod,
  RideType,
  UserRole,
} from "../types";

interface AppStateContextValue {
  state: AppState;
  setPickup: (point: LocationPoint | null) => void;
  setDropoff: (point: LocationPoint | null) => void;
  setSelectedRide: (ride: RideType | null) => void;
  setFareEstimate: (fare: number, distance: number, duration: number) => void;
  setActiveRideId: (id: bigint | null) => void;
  setUserRole: (role: UserRole | null) => void;
  setDriverInfo: (
    info: {
      name: string;
      phone: string;
      vehicle: string;
      rating: number;
    } | null,
  ) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  resetState: () => void;
}

const defaultState: AppState = {
  pickup: null,
  dropoff: null,
  selectedRide: null,
  fareEstimate: null,
  distanceKm: null,
  durationMinutes: null,
  activeRideId: null,
  userRole: null,
  driverName: null,
  driverPhone: null,
  driverVehicle: null,
  driverRating: null,
  paymentMethod: null,
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);

  const setPickup = useCallback((point: LocationPoint | null) => {
    setState((prev) => ({ ...prev, pickup: point }));
  }, []);

  const setDropoff = useCallback((point: LocationPoint | null) => {
    setState((prev) => ({ ...prev, dropoff: point }));
  }, []);

  const setSelectedRide = useCallback((ride: RideType | null) => {
    setState((prev) => ({ ...prev, selectedRide: ride }));
  }, []);

  const setFareEstimate = useCallback(
    (fare: number, distance: number, duration: number) => {
      setState((prev) => ({
        ...prev,
        fareEstimate: fare,
        distanceKm: distance,
        durationMinutes: duration,
      }));
    },
    [],
  );

  const setActiveRideId = useCallback((id: bigint | null) => {
    setState((prev) => ({ ...prev, activeRideId: id }));
  }, []);

  const setUserRole = useCallback((role: UserRole | null) => {
    setState((prev) => ({ ...prev, userRole: role }));
  }, []);

  const setDriverInfo = useCallback(
    (
      info: {
        name: string;
        phone: string;
        vehicle: string;
        rating: number;
      } | null,
    ) => {
      setState((prev) => ({
        ...prev,
        driverName: info?.name ?? null,
        driverPhone: info?.phone ?? null,
        driverVehicle: info?.vehicle ?? null,
        driverRating: info?.rating ?? null,
      }));
    },
    [],
  );

  const setPaymentMethod = useCallback((method: PaymentMethod) => {
    setState((prev) => ({ ...prev, paymentMethod: method }));
  }, []);

  const resetState = useCallback(() => {
    setState(defaultState);
  }, []);

  return React.createElement(
    AppStateContext.Provider,
    {
      value: {
        state,
        setPickup,
        setDropoff,
        setSelectedRide,
        setFareEstimate,
        setActiveRideId,
        setUserRole,
        setDriverInfo,
        setPaymentMethod,
        resetState,
      },
    },
    children,
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
