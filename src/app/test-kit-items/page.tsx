
import TestKitItems from "@/components/TestKits/TestKitsItems/TestKitsItems";
import { Suspense } from "react";

const TestKitItemsPage = () => {
    return (
      <Suspense>
        <div>
          <TestKitItems/>
        </div>
      </Suspense>
    );
  };
  export default TestKitItemsPage;