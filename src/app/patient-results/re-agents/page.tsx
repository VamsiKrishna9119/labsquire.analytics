"use client";
import Reagents from "@/components/PatientResults/Reagents";
import { Suspense } from "react";

const ToxiCologyPatientResults = () => {
    return (
        <Suspense>
            <div>
                <Reagents />
            </div>
        </Suspense>
    );
};
export default ToxiCologyPatientResults;
