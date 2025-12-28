import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductCardSkeletonProps {
  variant?: "default" | "compact" | "detailed" | "horizontal";
  count?: number;
}

export const ProductCardSkeleton = ({
  variant = "default",
  count = 1,
}: ProductCardSkeletonProps) => {
  const renderSkeleton = () => {
    if (variant === "default") {
      return (
        <Card className="overflow-hidden">
          <Skeleton className="aspect-square w-full" />
          <CardContent className="p-4 space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-4 w-24" />
            <div className="flex justify-between items-center">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Skeleton className="h-10 w-full" />
          </CardFooter>
        </Card>
      );
    }

    if (variant === "compact") {
      return (
        <Card className="flex p-3">
          <Skeleton className="h-24 w-24 flex-shrink-0" />
          <div className="flex-1 ml-3 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
            <div className="flex justify-between items-center">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </div>
        </Card>
      );
    }

    if (variant === "detailed") {
      return (
        <Card>
          <Skeleton className="aspect-[4/3] w-full" />
          <CardContent className="p-6 space-y-3">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <div className="flex justify-between">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-6 w-16" />
            </div>
          </CardContent>
        </Card>
      );
    }

    if (variant === "horizontal") {
      return (
        <Card className="flex flex-col sm:flex-row">
          <Skeleton className="aspect-square sm:aspect-auto sm:h-full sm:w-1/3" />
          <div className="flex-1 p-4 sm:p-6 space-y-3">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-20 w-full" />
            <div className="flex justify-between">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </div>
        </Card>
      );
    }
  };

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>{renderSkeleton()}</div>
      ))}
    </>
  );
};

export const ProductGridSkeleton = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <ProductCardSkeleton count={8} />
    </div>
  );
};