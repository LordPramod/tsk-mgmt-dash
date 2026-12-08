import { useRoutes } from "react-router-dom";
import { PAGE_ROUTES } from "./shared";
import { Layout } from "./shared/components";
export const App = () => {
  const routes = useRoutes(PAGE_ROUTES);

  return <Layout>{routes}</Layout>;
};

export default App;
