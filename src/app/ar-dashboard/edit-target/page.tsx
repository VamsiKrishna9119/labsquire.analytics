"use client";
import { EditCaseTypeWiseTargets } from "@/components/ArDashboard/EditCaseTypeWiseTargets";
import { Suspense } from "react";

const EditTargetPage = () => {
  return (
    <Suspense>
      <EditCaseTypeWiseTargets />
    </Suspense>
  );
};
export default EditTargetPage;
