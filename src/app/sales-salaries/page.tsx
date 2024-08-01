"use client"
import SalesRepsSalaries from "@/components/SalesRepSalaries";
import { Suspense } from "react";

const SalesSalariesPage = () => {
    return (
        <Suspense>
            <SalesRepsSalaries />
        </Suspense>
    );
}
export default SalesSalariesPage;