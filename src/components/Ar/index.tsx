import { monthWiseDashboardAPI } from "@/services/ArDashboard/monthWiseDasboardAPI";
import { useEffect, useState } from "react";
import MultipleColumnsTableForSalesRep from "../core/Table/MultitpleColumn/MultipleColumnsTableForSalesRep";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { monthWiseDashboardColumns } from "./monthWiseDashboardColumns";
import { addSerial } from "@/lib/Pipes/addSerial";
import { changeDateToUTC } from "@/lib/helpers/apiHelpers";
import { MonthwiseDashboardFilters } from "./MonthwiseDashboarFilters";
import ArCoreTable from "../core/Table/SingleColumn/ArCoreTable";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import LoadingComponent from "../core/LoadingComponent";
import { sortAndGetData } from "@/lib/Pipes/sortAndGetData";

interface QueryParamsProps {
  from_date: string;
  to_date: string;
  search: string;
  order_by: string;
  order_type: string;
}

export const ArDashboard = () => {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [data, setData] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
  );
  const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<any>();

  const queryPreparations = async ({
    fromDate,
    toDate,
    searchValue = searchParams?.search,
    orderBy = searchParams?.order_by,
    orderType = searchParams?.order_type,
  }: any) => {
    let queryParams: Partial<QueryParamsProps> = {};

    if (fromDate) {
      queryParams["from_date"] = fromDate;
    }
    if (toDate) {
      queryParams["to_date"] = toDate;
    }
    if (searchValue) {
      queryParams["search"] = searchValue;
    }
    if (orderBy) {
      queryParams["order_by"] = orderBy;
    }
    if (orderType) {
      queryParams["order_type"] = orderType;
    }

    try {
      await monthWiseDashboard(queryParams);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const monthWiseDashboard = async (queryParams: any) => {
    let queryString = prepareURLEncodedParams("", queryParams);
    router.push(`${pathname}${queryString}`);
    setLoading(true);
    try {
      const response = await monthWiseDashboardAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let data = addSerial(response?.data, 1, response?.data?.length);
        data = sortAndGetData(
          data,
          queryParams.order_by,
          queryParams.order_type
        );
        const modifieData = addSerial(data, 1, data?.length);
        setData(modifieData);
      }
    } catch (err: any) {
      console.log(err);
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
    queryPreparations({
      fromDate: searchParams?.from_date,
      toDate: searchParams?.to_date,
      searchValue: searchParams?.search,
      orderBy: searchParams?.order_by,
      orderType: searchParams?.order_type,
      general_sales_reps_exclude_count:
        searchParams?.general_sales_reps_exclude_count,
    });
    if (searchParams?.from_date) {
      setDateFilterDefaultValue(
        changeDateToUTC(searchParams?.from_date, searchParams?.to_date)
      );
    }
  }, [searchParams]);

  return (
    <div>
      <h1>AR Dashboard</h1>
      <MonthwiseDashboardFilters
        // totalSumValues={totalCaseTypesSum}
        // completeData={allCaseTypes}
        monthWiseDashboard={monthWiseDashboard}
        queryPreparations={queryPreparations}
        dateFilterDefaultValue={dateFilterDefaultValue}
        setDateFilterDefaultValue={setDateFilterDefaultValue}
      />
      <ArCoreTable
        data={data}
        columns={monthWiseDashboardColumns}
        loading={loading}
        // totalSumValues={totalCaseTypesSum}
        searchParams={searchParams}
        getData={monthWiseDashboard}
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};
