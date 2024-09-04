
import TestKitItems from "@/components/TestKits/TestKitsItems/TestKitsItems";
import { Suspense } from "react";

const TestKitItemsPage = () => {
    return (
      <Suspense>
        <div style={{maxWidth:"800px",margin:"auto",}}>
          <TestKitItems/>
        </div>
      </Suspense>
    );
  };
  export default TestKitItemsPage;