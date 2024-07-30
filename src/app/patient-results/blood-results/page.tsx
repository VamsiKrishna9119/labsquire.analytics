"use client";
import BloodResults from "@/components/PatientResults/BloodResults";
import { Suspense } from "react";

const PatientResults = () => {
  return (
    <Suspense>
      <div>
        <BloodResults />
      </div>
    </Suspense>
  );
};
export default PatientResults;
