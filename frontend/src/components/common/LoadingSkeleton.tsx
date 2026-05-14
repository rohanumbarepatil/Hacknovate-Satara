export const LoadingSkeleton = ({ className = "h-24" }: { className?: string }) => (
  <div className={`animate-pulse rounded-xl bg-white/10 ${className}`} />
);
