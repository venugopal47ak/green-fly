import Container from './Container';
import Skeleton from './Skeleton';

const PageSkeleton = ({ cards = 6 }) => (
  <Container className="page-pad py-10">
    <div className="space-y-4">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-4 w-72" />
    </div>
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: cards }).map((_, index) => (
        <div key={index} className="rustic-card overflow-hidden p-4">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="mt-4 h-4 w-24" />
          <Skeleton className="mt-3 h-6 w-48" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-4/5" />
          <Skeleton className="mt-6 h-11 w-full rounded-full" />
        </div>
      ))}
    </div>
  </Container>
);

export default PageSkeleton;
