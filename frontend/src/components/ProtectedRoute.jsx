import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  // If not logged in
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // If logged in
  return children;
}

export default ProtectedRoute;