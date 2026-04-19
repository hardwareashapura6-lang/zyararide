// Legacy page — superseded by ActiveNavigation
import { useNavigate } from "@tanstack/react-router";
import { Layout } from "../components/Layout";

export default function RideActive() {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center">
        <button
          type="button"
          onClick={() => navigate({ to: "/active-navigation" })}
          className="btn-primary"
        >
          Go to Active Navigation
        </button>
      </div>
    </Layout>
  );
}
