"use client";
import { ArCaseTypeWiseTargets } from "@/components/ArDashboard";
import { Suspense } from "react";

const ViewArDashboard = () => {
  return (
    <Suspense>
      <ArCaseTypeWiseTargets />
    </Suspense>
  );
};
export default ViewArDashboard;
