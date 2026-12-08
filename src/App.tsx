import { useRoutes } from "react-router-dom";
import { PAGE_ROUTES } from "./shared";
export const App = () => {
  const routes = useRoutes(PAGE_ROUTES);
  return <>{routes}</>;
};

export default App;
