import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { addSerial } from "@/lib/Pipes/addSerial";
import {
  changeDateToUTC,
  getUniqueMonthsForArDashboard,
  getUniqueMonthsForArInsurances,
} from "@/lib/helpers/apiHelpers";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import { sortAndGetData } from "@/lib/Pipes/sortAndGetData";
import { monthwiseDashboardAPI } from "@/services/ArDashboard/monthwiseDasboardAPI";
import LoadingComponent from "@/components/core/LoadingComponent";
// import { monthwiseCaseTypesColumns } from "./monthwiseCaseTypesColumns";
import ArCoreTable from "@/components/core/Table/SingleColumn/ArCoreTable";
import { monthwiseCaseTypesAPI } from "@/services/ArDashboard/monthwiseCaseTypesAPI";
import { monthwiseInsurancesColumns } from "./monthwiseInsurancesColumns";
import { monthwiseInsurancesAPI } from "@/services/ArDashboard/monthwiseInsurancesAPI";
import MultipleColumnsTableForAr from "@/components/core/Table/MultitpleColumn/MultipleTableColumnForAr";
import { MonthwiseDashboardFilters } from "../MonthwiseDashboarFilters";

interface QueryParamsProps {
  from_date: string;
  to_date: string;
  search: string;
  order_by: string;
  order_type: string;
}

export const MonthWiseInsurances = () => {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [data, setData] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
  );
  const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<any>();
  const [headerMonths, setHeaderMonths] = useState([]);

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
      await monthWiseInsurances(queryParams);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const monthWiseInsurances = async (queryParams: any) => {
    let queryString = prepareURLEncodedParams("", queryParams);
    router.push(`${pathname}${queryString}`);
    setLoading(true);
    try {
      const response = await monthwiseInsurancesAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let data = addSerial(response?.data, 1, response?.data?.length);
        let uniqueHeaderMonths: any = getUniqueMonthsForArInsurances(
          response?.data
        );
        setHeaderMonths(uniqueHeaderMonths);
        let sortedData = sortAndGetData(
          data,
          queryParams.order_by,
          queryParams.order_type
        );
        const modifieData = addSerial(sortedData, 1, data?.length);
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
      {/* <MonthwiseDashboardFilters
        monthWiseDashboard={monthWiseInsurances}
        queryPreparations={queryPreparations}
        dateFilterDefaultValue={dateFilterDefaultValue}
        setDateFilterDefaultValue={setDateFilterDefaultValue}
      /> */}
      <MultipleColumnsTableForAr
        data={data}
        columns={monthwiseInsurancesColumns({ headerMonths })}
        loading={loading}
        searchParams={searchParams}
        getData={monthWiseInsurances}
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};
