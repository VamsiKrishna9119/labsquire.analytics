import { TestKits } from "@/components/TestKits";
import { Suspense } from "react";

const ShowTestKits = () => {
  return (
    <Suspense>
      <TestKits />
    </Suspense>
  );
};
export default ShowTestKits;
