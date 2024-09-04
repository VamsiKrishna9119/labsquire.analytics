"use client";
import { MonthWiseCaseTypeDetails } from "@/components/Ar/MonthwiseCaseTypes";
import { Suspense } from "react";

const ArMonthWiseCaseTypePage = () => {
  return (
    <Suspense>
      <MonthWiseCaseTypeDetails />
    </Suspense>
  );
};

export default ArMonthWiseCaseTypePage;
