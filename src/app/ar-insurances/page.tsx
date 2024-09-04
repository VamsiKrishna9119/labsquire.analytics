"use client";
import { MonthWiseInsurances } from "@/components/Ar/MonthwiseInsurances";
import { Suspense } from "react";

const MonthWiseInsurancePage = () => {
  return (
    <Suspense>
      <MonthWiseInsurances />
    </Suspense>
  );
};

export default MonthWiseInsurancePage;
