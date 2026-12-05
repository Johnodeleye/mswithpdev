import { Suspense } from "react";
import ThankYou from "@/components/ThankYouContent";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ThankYou />
    </Suspense>
  );
}