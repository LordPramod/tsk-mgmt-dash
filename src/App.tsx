import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import { PAGE_ROUTES } from "./shared";
import { Layout } from "./shared/components";
export const App = () => {
  const routes = useRoutes(PAGE_ROUTES);

  return (
    <Layout>
      <Suspense
        fallback={
          <div
            role="status"
            aria-live="polite"
            className="flex min-h-48 items-center justify-center text-muted-foreground"
          >
            Loading tasks...
          </div>
        }
      >
        {routes}
      </Suspense>
    </Layout>
  );
};

export default App;
