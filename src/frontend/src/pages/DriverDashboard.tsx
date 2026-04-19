import { useNavigate } from "@tanstack/react-router";
import { Bell, Layers, MapPin, Menu, Navigation, Star, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BottomSheet } from "../components/BottomSheet";
import type { LocationPoint } from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────

interface RideRequestCard {
  id: number;
  riderName: string;
  riderRating: number;
  fare: number;
  pickup: string;
  dropoff: string;
  distanceAway: string;
  timeAway: string;
  pickupLat: number;
  pickupLng: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_REQUESTS: RideRequestCard[] = [
  {
    id: 1,
    riderName: "Priya Sharma",
    riderRating: 4.7,
    fare: 224,
    pickup: "Connaught Place, New Delhi",
    dropoff: "India Gate, New Delhi",
    distanceAway: "1.2 km",
    timeAway: "4 min",
    pickupLat: 28.6315,
    pickupLng: 77.2167,
  },
  {
    id: 2,
    riderName: "Arjun Mehta",
    riderRating: 4.9,
    fare: 336,
    pickup: "Lajpat Nagar Metro, Delhi",
    dropoff: "Select Citywalk, Saket",
    distanceAway: "2.8 km",
    timeAway: "7 min",
    pickupLat: 28.5672,
    pickupLng: 77.2432,
  },
];

// ─── Map Component (driver mode) ──────────────────────────────────────────────

function DriverMap({
  driverLocation,
  pickupPoints,
  onCenterDriver,
  centerTrigger,
}: {
  driverLocation: LocationPoint | null;
  pickupPoints: { lat: number; lng: number }[];
  onCenterDriver: () => void;
  centerTrigger: number;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null);
  const driverMarkerRef = useRef<any>(null);
  const pickupMarkersRef = useRef<any[]>([]);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;
    let cancelled = false;

    (async () => {
      const L = (await import("leaflet")).default;

      (L.Icon.Default.prototype as any)._getIconUrl = undefined;
      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      if (cancelled || !mapRef.current) return;

      const map = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false,
      }).setView([28.6139, 77.209], 13);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(map);

      leafletMapRef.current = map;
    })();

    return () => {
      cancelled = true;
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, []);

  // Update driver marker
  useEffect(() => {
    if (!leafletMapRef.current || !driverLocation) return;

    (async () => {
      const L = (await import("leaflet")).default;
      const map = leafletMapRef.current;
      if (!map) return;

      const carIcon = L.divIcon({
        className: "",
        html: `<div style="width:36px;height:36px;background:#2563EB;border:3px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(37,99,235,0.5);font-size:16px">🚗</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      if (driverMarkerRef.current) {
        driverMarkerRef.current.setLatLng([
          driverLocation.lat,
          driverLocation.lng,
        ]);
      } else {
        driverMarkerRef.current = L.marker(
          [driverLocation.lat, driverLocation.lng],
          { icon: carIcon },
        )
          .addTo(map)
          .bindPopup("You are here");

        map.setView([driverLocation.lat, driverLocation.lng], 14);
      }
    })();
  }, [driverLocation]);

  // Update pickup request markers
  useEffect(() => {
    if (!leafletMapRef.current) return;

    (async () => {
      const L = (await import("leaflet")).default;
      const map = leafletMapRef.current;
      if (!map) return;

      for (const m of pickupMarkersRef.current) m.remove();
      pickupMarkersRef.current = [];

      for (const pt of pickupPoints) {
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:12px;height:12px;background:#f97316;border:2px solid white;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.3)"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6],
        });
        const m = L.marker([pt.lat, pt.lng], { icon })
          .addTo(map)
          .bindPopup("Ride request here");
        pickupMarkersRef.current.push(m);
      }
    })();
  }, [pickupPoints]);

  // Center on driver
  useEffect(() => {
    if (!leafletMapRef.current || !driverLocation || centerTrigger === 0)
      return;
    leafletMapRef.current.flyTo([driverLocation.lat, driverLocation.lng], 15, {
      animate: true,
      duration: 0.8,
    });
  }, [centerTrigger, driverLocation]);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />
      <div
        ref={mapRef}
        className="absolute inset-0 w-full h-full"
        data-ocid="driver_dashboard.map.canvas_target"
      />
      {/* Center driver button */}
      <button
        type="button"
        data-ocid="driver_dashboard.gps_button"
        onClick={onCenterDriver}
        aria-label="Center map on my location"
        className="absolute right-4 z-[500] w-11 h-11 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-smooth"
        style={{ bottom: "calc(50% + 20px)" }}
      >
        <Navigation className="w-5 h-5" />
      </button>
      {/* Layers button */}
      <button
        type="button"
        data-ocid="driver_dashboard.layers_button"
        aria-label="Map layers"
        className="absolute right-4 z-[500] w-11 h-11 bg-card text-foreground rounded-full shadow-md border border-border flex items-center justify-center hover:bg-muted/50 transition-smooth"
        style={{ bottom: "calc(50% - 36px)" }}
      >
        <Layers className="w-4 h-4" />
      </button>
    </>
  );
}

// ─── Earnings Card ─────────────────────────────────────────────────────────────

function EarningsCard({
  earnings,
  tripCount,
}: {
  earnings: number;
  tripCount: number;
}) {
  return (
    <div className="card-elevated p-4 mb-4 flex items-center justify-between">
      <div>
        <p className="text-xs text-muted-foreground mb-0.5 font-medium uppercase tracking-wide">
          Today's Earnings
        </p>
        <p className="text-3xl font-black font-display text-foreground">
          ₹{earnings.toFixed(2)}
        </p>
      </div>
      <div className="text-right">
        <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary rounded-full px-3 py-1.5">
          <span className="text-sm font-bold">{tripCount}</span>
          <span className="text-xs font-medium">
            {tripCount === 1 ? "trip" : "trips"}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground mt-1">Today</p>
      </div>
    </div>
  );
}

// ─── Ride Request Card ─────────────────────────────────────────────────────────

function RideCard({
  ride,
  index,
  onAccept,
  onDecline,
}: {
  ride: RideRequestCard;
  index: number;
  onAccept: (id: number) => void;
  onDecline: (id: number) => void;
}) {
  return (
    <div
      className="card-elevated p-4"
      data-ocid={`driver_dashboard.ride_request.item.${index + 1}`}
    >
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-base shrink-0">
            👤
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground leading-tight">
              {ride.riderName}
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="text-xs text-muted-foreground">
                {ride.riderRating}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-black font-display text-primary">
            ₹{ride.fare}
          </p>
          <span className="text-[11px] bg-muted text-muted-foreground rounded-full px-2 py-0.5">
            {ride.distanceAway} · {ride.timeAway} away
          </span>
        </div>
      </div>

      {/* Route */}
      <div className="space-y-2 mb-3">
        <div className="flex items-start gap-2.5">
          <div className="mt-1 w-3 h-3 rounded-full bg-primary shrink-0" />
          <p className="text-sm text-foreground leading-snug truncate">
            {ride.pickup}
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 w-3.5 h-3.5 text-destructive shrink-0" />
          <p className="text-sm text-muted-foreground leading-snug truncate">
            {ride.dropoff}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          type="button"
          data-ocid={`driver_dashboard.decline_button.${index + 1}`}
          onClick={() => onDecline(ride.id)}
          className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground border border-border hover:bg-muted/50 transition-smooth flex items-center justify-center gap-1.5"
        >
          <X className="w-3.5 h-3.5" />
          Decline
        </button>
        <button
          type="button"
          data-ocid={`driver_dashboard.accept_button.${index + 1}`}
          onClick={() => onAccept(ride.id)}
          className="flex-[2] py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-smooth"
        >
          Accept
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DriverDashboard() {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(false);
  const [requests, setRequests] = useState<RideRequestCard[]>([]);
  const [earnings] = useState(0);
  const [tripCount] = useState(0);
  const [driverLocation, setDriverLocation] = useState<LocationPoint | null>(
    null,
  );
  const [centerTrigger, setCenterTrigger] = useState(0);
  const [notifCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  // Geolocation watcher
  useEffect(() => {
    if (!("geolocation" in navigator)) return;
    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        setDriverLocation({
          lat: coords.latitude,
          lng: coords.longitude,
          address: "Current Location",
        });
      },
      () => {
        // Fallback to Delhi center
        setDriverLocation({
          lat: 28.6139,
          lng: 77.209,
          address: "New Delhi",
        });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 },
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // Poll for ride requests when online
  useEffect(() => {
    if (!isOnline) {
      setRequests([]);
      if (pollRef.current) clearInterval(pollRef.current);
      return;
    }

    // Load mock data immediately
    setRequests(MOCK_REQUESTS);

    // Poll every 10 seconds
    pollRef.current = setInterval(() => {
      // In production: fetch from backend actor
      // For now, keep mock data stable
      setRequests((prev) => (prev.length === 0 ? MOCK_REQUESTS : prev));
    }, 10_000);

    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [isOnline]);

  const handleAccept = useCallback(
    (id: number) => {
      const ride = requests.find((r) => r.id === id);
      navigate({
        to: "/ride-request",
        // Pass rideId in state when router supports it
      });
      void ride;
    },
    [navigate, requests],
  );

  const handleDecline = useCallback((id: number) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const handleCenterDriver = useCallback(() => {
    setCenterTrigger((n) => n + 1);
  }, []);

  const pickupPoints = isOnline
    ? requests.map((r) => ({ lat: r.pickupLat, lng: r.pickupLng }))
    : [];

  return (
    <div
      className="relative w-full max-w-sm mx-auto overflow-hidden bg-background"
      style={{ height: "100dvh" }}
      data-ocid="driver_dashboard.page"
    >
      {/* ── Full-screen map ── */}
      <div className="absolute inset-0">
        <DriverMap
          driverLocation={driverLocation}
          pickupPoints={pickupPoints}
          onCenterDriver={handleCenterDriver}
          centerTrigger={centerTrigger}
        />
      </div>

      {/* ── Top overlay header ── */}
      <div
        className="absolute top-0 left-0 right-0 z-[600] flex items-center justify-between px-4 py-3"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.97) 70%, rgba(255,255,255,0))",
          paddingTop: "env(safe-area-inset-top, 12px)",
        }}
      >
        {/* Hamburger + dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            data-ocid="driver_dashboard.menu_button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="w-10 h-10 bg-card rounded-full shadow-sm border border-border flex items-center justify-center hover:bg-muted/50 transition-smooth"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>

          {menuOpen && (
            <div
              className="absolute top-12 left-0 z-[700] bg-card border border-border rounded-xl shadow-lg overflow-hidden min-w-[160px]"
              data-ocid="driver_dashboard.menu_dropdown"
            >
              {[
                { label: "My Profile", ocid: "driver_dashboard.menu_profile" },
                { label: "Earnings", ocid: "driver_dashboard.menu_earnings" },
                { label: "Settings", ocid: "driver_dashboard.menu_settings" },
                { label: "Log Out", ocid: "driver_dashboard.menu_logout" },
              ].map(({ label, ocid }) => (
                <button
                  key={label}
                  type="button"
                  data-ocid={ocid}
                  onClick={() => setMenuOpen(false)}
                  className="w-full px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-muted/50 transition-smooth border-b border-border last:border-b-0"
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        <span className="font-display font-bold text-lg text-foreground tracking-tight">
          ZyaraRide
        </span>

        <button
          type="button"
          data-ocid="driver_dashboard.notifications_button"
          aria-label={`Notifications${notifCount > 0 ? `, ${notifCount} pending` : ""}`}
          className="relative w-10 h-10 bg-card rounded-full shadow-sm border border-border flex items-center justify-center hover:bg-muted/50 transition-smooth"
        >
          <Bell className="w-5 h-5 text-foreground" />
          {notifCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
              {notifCount}
            </span>
          )}
          {isOnline && requests.length > 0 && notifCount === 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
              {requests.length}
            </span>
          )}
        </button>
      </div>

      {/* ── Bottom sheet ── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[600]"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <BottomSheet hasHandle>
          <div className="px-4 pb-6 overflow-y-auto max-h-[62dvh]">
            {/* Online/Offline toggle */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">
                  Driver Status
                </span>
                <span className="text-xs text-muted-foreground">
                  {isOnline
                    ? "You're visible to riders"
                    : "Go online to receive rides"}
                </span>
              </div>

              <button
                type="button"
                data-ocid="driver_dashboard.status_toggle"
                onClick={() => setIsOnline((v) => !v)}
                aria-pressed={isOnline}
                aria-label={isOnline ? "Go offline" : "Go online"}
                className={`relative inline-flex items-center rounded-full px-5 py-2.5 text-sm font-bold transition-smooth shadow-sm ${
                  isOnline
                    ? "bg-green-500 text-white"
                    : "bg-muted text-muted-foreground border border-border"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full mr-2 ${
                    isOnline
                      ? "bg-white animate-pulse"
                      : "bg-muted-foreground/50"
                  }`}
                />
                {isOnline ? "ONLINE" : "OFFLINE"}
              </button>
            </div>

            {/* Earnings */}
            <EarningsCard earnings={earnings} tripCount={tripCount} />

            {/* Nearby requests */}
            {isOnline && requests.length > 0 && (
              <>
                <p className="text-sm font-semibold text-foreground mb-3">
                  Nearby Requests
                  <span className="ml-2 bg-primary/10 text-primary text-xs font-bold rounded-full px-2 py-0.5">
                    {requests.length}
                  </span>
                </p>
                <div className="flex flex-col gap-3">
                  {requests.map((ride, i) => (
                    <RideCard
                      key={ride.id}
                      ride={ride}
                      index={i}
                      onAccept={handleAccept}
                      onDecline={handleDecline}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Offline empty state */}
            {!isOnline && (
              <div
                className="card-elevated p-5 text-center"
                data-ocid="driver_dashboard.offline_state.empty_state"
              >
                <p className="text-4xl mb-2">💤</p>
                <p className="font-semibold text-foreground text-sm mb-1">
                  You're offline
                </p>
                <p className="text-xs text-muted-foreground">
                  Tap <strong>OFFLINE</strong> above to start receiving rides
                </p>
              </div>
            )}

            {/* Online but no requests */}
            {isOnline && requests.length === 0 && (
              <div
                className="card-elevated p-5 text-center"
                data-ocid="driver_dashboard.no_requests.empty_state"
              >
                <p className="text-4xl mb-2">🔍</p>
                <p className="font-semibold text-foreground text-sm mb-1">
                  Looking for rides…
                </p>
                <p className="text-xs text-muted-foreground">
                  You'll be notified when a rider needs you nearby
                </p>
              </div>
            )}
          </div>
        </BottomSheet>
      </div>
    </div>
  );
}
