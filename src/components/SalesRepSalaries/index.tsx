"use client"
import { getSalesRepSalariesAPI } from "@/services/salesRepSalariesAPIs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { addSerial } from "@/lib/Pipes/addSerial";
import LoadingComponent from "../core/LoadingComponent";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { salesRepSalariescolumnDef } from "./SalesRepSalariesColumns";
import SalesRepsSalariesFilters from "./SalesRepsSalariesFilters";
import { getUniqueMonths } from "@/lib/helpers/apiHelpers";
import { prepareURLEncodedParams } from "../utils/prepareUrlEncodedParams";

const SalesRepsSalaries = () => {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();

    const [loading, setLoading] = useState<boolean>(true);
    const [allSalariesData, setAllSalariesData] = useState<any>([]);
    const [totalSumValues, setTotalSumValues] = useState<any>([]);
    const [coloumSums, setColoumnsSums] = useState({});
    const [defaultYearValue, setDefaultYearValue] = useState<any>();
    const [monthData, setMonthData] = useState<any>({});
    const [open, setOpen] = useState(false);
    const [searchParams, setSearchParams] = useState(
        Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
    );

    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleCose = () => {
        setOpen(false);
    };

    const getAllSalesRepSalaries = async ({
        year = searchParams?.year
    }: any) => {
        setLoading(true);
        let queryParams: any = {
            year: year,
        };
        if (year) {
            queryParams["year"] = year;
        }
        let queryString = prepareURLEncodedParams("", queryParams);

        router.push(`${pathname}${queryString}`);
        try {
            const response = await getSalesRepSalariesAPI(queryParams);
            if (response.status == 200 || response.status == 201) {
                let modifieData = addSerial(response?.data, 1, response?.data.length);
                setAllSalariesData(modifieData);
                let uniqueMonths = getUniqueMonths(response?.data);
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
        setSearchParams(
            Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
        );
    }, [params]);

    useEffect(() => {
        getAllSalesRepSalaries({
            year: searchParams?.year
        });
    }, []);

    return (
        <div>
            <SalesRepsSalariesFilters
                getData={getAllSalesRepSalaries}
                dateFilterDefaultValue={defaultYearValue}
                setDateFilterDefaultValue={setDefaultYearValue}
                searchParams={searchParams}
            />
            <MultipleColumnsTableForTargets
                data={allSalariesData}
                columns={salesRepSalariescolumnDef({
                    handleClickOpen: { handleClickOpen },
                    handleCose: { handleCose },
                    open: { open },
                    setMonthData: { setMonthData },
                    monthData: { monthData }
                })}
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