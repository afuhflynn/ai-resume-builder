import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export const DashboardResumesLoading = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, index) => (
        <Card
          className="hover:shadow-md transition-shadow h-full flex flex-col"
          key={index}
        >
          <CardHeader className="flex flex-col gap-2">
            <Skeleton className="h-5 w-10" />
            <Skeleton className="h-5 w-20" />
          </CardHeader>
          <CardContent className="flex-1">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-8" />
              </div>
              <Skeleton className="h-5 w-full transition-all duration-500" />
            </div>
          </CardContent>
          <CardFooter>
            <Skeleton className="w-full h-12" />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};
