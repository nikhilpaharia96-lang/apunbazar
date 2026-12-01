/**
 * components/skeletons.tsx — Reusable loading skeletons shaped like the real content,
 * so the page doesn't jump (or flash a wrong "empty" state) while data loads.
 */
import { Skeleton } from "@/components/ui/skeleton";

/** Placeholder rows for an "orders" list (account page). */
export function OrderRowsSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className="divide-y divide-gray-100">
      <span className="sr-only">Loading your orders…</span>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="py-3 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-3/4 max-w-[260px]" />
          </div>
          <div className="flex flex-col items-end gap-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-20 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Checkout page placeholder: form card + order-summary card. */
export function CheckoutSkeleton() {
  return (
    <div className="min-h-screen" style={{ background: "#f8f9fa" }} role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading checkout…</span>
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <Skeleton className="h-8 w-40 mb-2" />
        <Skeleton className="h-4 w-64 mb-6" />
        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3 bg-white rounded-2xl border border-gray-100 p-5 space-y-4">
            <Skeleton className="h-5 w-40" />
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-11 w-full rounded-xl" />
              </div>
            ))}
          </div>
          <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 space-y-4 self-start">
            <Skeleton className="h-5 w-32" />
            {[0, 1].map((i) => (
              <div key={i} className="flex gap-3">
                <Skeleton className="h-14 w-14 rounded-xl shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
            <Skeleton className="h-px w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
