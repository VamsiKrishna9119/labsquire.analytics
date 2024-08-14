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
import dayjs from "dayjs";
import { customSortByMonth, sortByMonth } from "@/lib/Pipes/sortAndGetData";

const SalesRepsSalaries = () => {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();

    const [loading, setLoading] = useState<boolean>(true);
    const [allSalariesData, setAllSalariesData] = useState<any>([]);
    const [totalSumValues, setTotalSumValues] = useState<any>([]);
    const [completeData, setCompleteData] = useState([]);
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

    const queryPreparations = async ({
        year,
        search = searchParams?.search,
        orderBy = searchParams?.order_by,
        orderType = searchParams?.order_type,
    }: any) => {
        const currentYear = defaultYearValue?.value
        let queryParams: any = {
            year: currentYear
        };
        if (year) {
            queryParams["year"] = year;
        }
        if (search) {
            queryParams["search"] = search;
        }
        if (orderBy) {
            queryParams["order_by"] = orderBy;
        }
        if (orderType) {
            queryParams["order_type"] = orderType;
        }

        try {
            await getAllSalesRepSalaries(queryParams);
        } catch (err: any) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getAllSalesRepSalaries = async (queryParams: any) => {
        setLoading(true);

        try {
            let queryString = prepareURLEncodedParams("", queryParams);

            router.push(`${pathname}${queryString}`);
            const response = await getSalesRepSalariesAPI(queryParams);
            if (response.status == 200 || response.status == 201) {

                let modifieData = addSerial(response?.data, 1, response?.data.length);
                setCompleteData(response?.data);
                if (queryParams.search) {
                    modifieData = modifieData.filter((item: any) =>
                        item.sales_rep_name
                            ?.toLowerCase()
                            ?.includes(queryParams.search?.toLowerCase()?.trim())
                    );
                }

                if (queryParams.order_by) {
                    modifieData = sortByMonth(
                        modifieData,
                        queryParams.order_type,
                        queryParams.order_by
                    );
                }

                setAllSalariesData(modifieData);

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
                await queryPreparations({
                    year: searchParams?.year,
                    search: searchParams?.search,
                });
            } else {
                toast.error(response.message);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const onUpdateData = ({
        search = searchParams?.search,
        orderBy = searchParams?.order_by,
        orderType = searchParams?.order_type as "asc" | "desc",
    }: Partial<{
        search: string;
        orderBy: string;
        orderType: "asc" | "desc";
    }>) => {
        let queryParams: any = {};
        if (search) {
            queryParams["search"] = search;
        }
        if (orderBy) {
            queryParams["order_by"] = orderBy;
        }
        if (orderType) {
            queryParams["order_type"] = orderType;
        }
        if (params.get("year")) {
            queryParams["year"] = params.get("year");
        }

        router.push(`${pathname}${prepareURLEncodedParams("", queryParams)}`);
        let data: any = [...completeData];

        if (orderBy && orderType) {
            if (orderBy) {
                data = sortByMonth(
                    data,
                    queryParams.order_type,
                    queryParams.order_by
                );
            }
            if (search) {
                data = data.filter((item: any) =>
                    item.sales_rep_name
                        ?.toLowerCase()
                        ?.includes(search?.toLowerCase()?.trim())
                );
            }
        } else {
            data = [...completeData];
            if (search) {
                data = data.filter((item: any) =>
                    item.sales_rep_name
                        ?.toLowerCase()
                        ?.includes(search?.toLowerCase()?.trim())
                );
            }
        }
        const modifieData = addSerial(data, 1, data?.length);
        setAllSalariesData(modifieData);
    };

    useEffect(() => {
        setSearchParams(
            Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
        );
    }, [params]);

    useEffect(() => {
        getAllSalesRepSalaries({
            year: searchParams?.year ? searchParams?.year : "2024",
            search: searchParams?.search ? searchParams?.search : ""
        });
    }, [monthsArray]);

    return (
        <div id="salesRepSalaries">
            <SalesRepsSalariesFilters
                onUpdateData={onUpdateData}
                queryPreparations={queryPreparations}
                getData={getAllSalesRepSalaries}
                dateFilterDefaultValue={defaultYearValue}
                setDateFilterDefaultValue={setDefaultYearValue}
                searchParams={searchParams}
                setMonthsArray={setMonthsArray}
                monthsArray={monthsArray}
            />
            <div className="s-no" >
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

        </div>
    );
}
export default SalesRepsSalaries;