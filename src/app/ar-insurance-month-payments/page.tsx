"use client";
import ArInsuranceMonthPayments from "@/components/Ar/MonthwiseInsurancePayments";
import { Suspense } from "react";

const ArInsuranceMonthPaymentsPage = () => {
  return (
    <Suspense>
      <ArInsuranceMonthPayments />
    </Suspense>
  );
};
export default ArInsuranceMonthPaymentsPage;
