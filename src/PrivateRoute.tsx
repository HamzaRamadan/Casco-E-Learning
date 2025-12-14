import { Navigate, Outlet } from "react-router-dom";

interface PrivateRouteProps {
  isLoggedIn: boolean;
  redirectPath?: string;
}

export default function PrivateRoute({
  isLoggedIn,
  redirectPath = "/notfound",
}: PrivateRouteProps) {
  if (!isLoggedIn) {
    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
}
