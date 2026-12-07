import { Suspense } from "react";
import ExplorePage from "./market";

export default function ExploreRoute() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-16 text-center text-sm text-gray-500">
          Chargement du marché…
        </div>
      }
    >
      <ExplorePage />
    </Suspense>
  );
}
