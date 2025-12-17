import { Card, CardContent, CardHeader } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export const ResumesLoading = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, index) => (
        <Card
          className="group hover:shadow-md transition-shadow flex flex-col"
          key={index}
        >
          <CardHeader className="flex w-full justify-between items-start">
            <div className="flex flex-col gap-4">
              <Skeleton className="h-5 w-10" />
              <Skeleton className="h-5 w-20" />
            </div>
            <Skeleton className="h-4 w-4" />
          </CardHeader>
          <CardContent className="flex-1">
            <div className="aspect-210/297 w-full bg-muted rounded-md flex items-center justify-center mb-4 border overflow-hidden relative">
              <Skeleton className="w-full h-full" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
