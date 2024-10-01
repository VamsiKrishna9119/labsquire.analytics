
import TestKitItems from "@/components/TestKits/TestKitsItems/TestKitsItems";
import { Suspense } from "react";

const TestKitItemsPage = () => {
    return (
      <Suspense>
        <div id="testKits" style={{maxWidth:"xl",margin:"auto",}}>
          <TestKitItems/>
        </div>
      </Suspense>
    );
  };
  export default TestKitItemsPage;