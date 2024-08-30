"use client";
import { AllInsuranceList } from "@/components/ArDashboard";
import { Suspense } from "react";

const ViewArDashboard = () => {
  return (
    <Suspense>
      <AllInsuranceList />
    </Suspense>
  );
};
export default ViewArDashboard;
