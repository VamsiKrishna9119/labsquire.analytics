"use client"
import { getSalesRepSalariesAPI } from "@/services/salesRepSalariesAPIs";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { addSerial } from "@/lib/Pipes/addSerial";
import LoadingComponent from "../core/LoadingComponent";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { salesRepSalariescolumnDef } from "./SalesRepSalariesColumns";
import SalesRepsSalariesFilters from "./SalesRepsSalariesFilters";
import { getUniqueMonths } from "@/lib/helpers/apiHelpers";

const SalesRepsSalaries = () => {
    const params = useSearchParams();

    const [loading, setLoading] = useState<boolean>(true);
    const [allSalariesData, setAllSalariesData] = useState<any>([]);
    const [totalSumValues, setTotalSumValues] = useState<any>([]);
    const [headerMonths, setHeaderMonths] = useState<any>([]);
    const [coloumSums, setColoumnsSums] = useState({});
    const [defaultYearValue, setDefaultYearValue] = useState<any>();
    const [searchParams, setSearchParams] = useState(
        Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
    );

    const getAllSalesRepSalaries = async () => {
        setLoading(true);
        try {
            const response = await getSalesRepSalariesAPI();
            if (response.status == 200 || response.status == 201) {
                let modifieData = addSerial(response?.data, 1, response?.data.length);
                setAllSalariesData(modifieData);
                let uniqueMonths = getUniqueMonths(response?.data);
                setHeaderMonths(uniqueMonths);
            } else {
                throw response;
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getAllSalesRepSalaries();
    }, []);

    return (
        <div>
            <SalesRepsSalariesFilters
                dateFilterDefaultValue={defaultYearValue}
                setDateFilterDefaultValue={setDefaultYearValue}
            />
            <MultipleColumnsTableForTargets
                data={allSalariesData}
                columns={salesRepSalariescolumnDef}
                loading={loading}
                searchParams={searchParams}
                getData={getAllSalesRepSalaries}
                totalSumValues={coloumSums}
                anotherSumValues={totalSumValues}
            />
            <LoadingComponent loading={loading} />
        </div>
    );
}
export default SalesRepsSalaries;