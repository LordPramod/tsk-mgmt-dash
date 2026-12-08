import { ROUTES_CONFIG } from "../config";
import { Navigate } from "react-router-dom";

export const PAGE_ROUTES = [
  { path: ROUTES_CONFIG.DASHBOARD, element: <>Test only</> },
  {
    path: ROUTES_CONFIG.NO_MATCH,
    element: <Navigate to={ROUTES_CONFIG.DASHBOARD} />,
  },
];
