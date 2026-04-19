// Legacy page — superseded by BookingScreen
import { useNavigate } from "@tanstack/react-router";
import { Layout } from "../components/Layout";

export default function LocationScreen() {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center">
        <button
          type="button"
          onClick={() => navigate({ to: "/booking" })}
          className="btn-primary"
        >
          Go to Booking
        </button>
      </div>
    </Layout>
  );
}
