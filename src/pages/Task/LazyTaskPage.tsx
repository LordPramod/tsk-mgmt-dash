import { lazy } from "react";

const TaskPage = lazy(() =>
  import("./TaskPage").then(({ TaskPage }) => ({
    default: TaskPage,
  })),
);

export const LazyTaskPage = () => <TaskPage />;
