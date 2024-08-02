"use client"
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast, Toaster } from "sonner";
import { getUniqueMonths } from "@/lib/helpers/apiHelpers";
import { addSerial } from "@/lib/Pipes/addSerial";
import { getSalesRepSalariesAPI, updateSalesRepsSalariesAPI } from "@/services/salesRepSalariesAPIs";
import LoadingComponent from "../core/LoadingComponent";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { prepareURLEncodedParams } from "../utils/prepareUrlEncodedParams";
import { salesRepSalariescolumnDef } from "./SalesRepSalariesColumns";
import SalesRepsSalariesFilters from "./SalesRepsSalariesFilters";

const SalesRepsSalaries = () => {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();

    const [loading, setLoading] = useState<boolean>(true);
    const [allSalariesData, setAllSalariesData] = useState<any>([]);
    const [totalSumValues, setTotalSumValues] = useState<any>([]);
    const [coloumSums, setColoumnsSums] = useState({});
    const [defaultYearValue, setDefaultYearValue] = useState<any>();
    const [monthData, setMonthData] = useState({});
    const [id, setId] = useState<any>()
    const [open, setOpen] = useState(false);
    const [focusedField, setFocusedField] = useState<any>();
    const [monthsArray, setMonthsArray] = useState<any>(["jan", "feb", "mar", "apr"]);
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
        year = searchParams?.year ? searchParams?.year : "2024"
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

    const updateTargets = async (id: any) => {
        setLoading(true);
        try {
            let body = {
                ...monthData,
            };

            const response = await updateSalesRepsSalariesAPI(body, id);
            if (response.status == 200 || response.status == 201) {
                toast.success(response.message);
                handleCose();
                setMonthData({});
                setId(null);
                getAllSalesRepSalaries({});
            } else {
                toast.error(response.message);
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
    }, [monthsArray]);

    return (
        <div id="salesRepSalaries">
            <SalesRepsSalariesFilters
                getData={getAllSalesRepSalaries}
                dateFilterDefaultValue={defaultYearValue}
                setDateFilterDefaultValue={setDefaultYearValue}
                searchParams={searchParams}
                setMonthsArray={setMonthsArray}
                monthsArray={monthsArray}
            />
            <MultipleColumnsTableForTargets
                data={allSalariesData}
                columns={salesRepSalariescolumnDef({
                    handleClickOpen,
                    handleCose,
                    open,
                    setMonthData,
                    monthData,
                    setId,
                    id,
                    updateTargets,
                    setFocusedField,
                    focusedField,
                    setMonthsArray,
                    monthsArray
                })}
                loading={loading}
                searchParams={searchParams}
                getData={getAllSalesRepSalaries}
                totalSumValues={coloumSums}
                anotherSumValues={totalSumValues}
            />
            <LoadingComponent loading={loading} />
            <Toaster richColors closeButton position="top-right" />
        </div>
    );
}
export default SalesRepsSalaries;