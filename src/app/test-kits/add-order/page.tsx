import { AddOrder } from "@/components/TestKits/AddTestKit";
import { Suspense } from "react";

const Add = () => {
  return (
    <Suspense>
      <AddOrder />
    </Suspense>
  );
};
export default Add;
