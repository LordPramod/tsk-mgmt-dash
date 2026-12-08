import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";

export const TaskCard = () => {
  const tasks = [
    {
      id: "1",
      title: "Design onboarding flow",
      description: "Wireframes and prototype for the new user onboarding.",
      status: "in_progress",
      priority: "high",
      dueDate: "2026-12-04",
      createdAt: "2026-11-02T09:07:00.000Z",
      assignedUserId: "u1",
    },
  ];
  return (
    <div className="grid grid-cols-4 gap-4">
      {tasks.map((item, i) => (
        <Card className="min-w-0" key={i}>
          <CardHeader>
            <CardTitle>{item.title}</CardTitle>
          </CardHeader>
          <CardContent>{item.description}</CardContent>
          <CardFooter className="flex-col gap-2">
            <div className="flex w-full gap-4">
              <Button type="submit" className="flex-1">
                Login
              </Button>

              <Button variant="outline" className="flex-1">
                Login with Google
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};
