import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { monthWiseDashboardColumns } from "./monthWiseDashboardColumns";
import { addSerial } from "@/lib/Pipes/addSerial";
import { changeDateToUTC } from "@/lib/helpers/apiHelpers";
import { MonthwiseDashboardFilters } from "./MonthwiseDashboarFilters";
import ArCoreTable from "../core/Table/SingleColumn/ArCoreTable";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import LoadingComponent from "../core/LoadingComponent";
import { sortAndGetData } from "@/lib/Pipes/sortAndGetData";
import { monthwiseDashboardAPI } from "@/services/ArDashboard/monthwiseDasboardAPI";

export const ArDashboard = () => {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [data, setData] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
  );
  const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<Date[]>(
    []
  );
  const [totalSumValues, setTotalSumValues] = useState<any>([]);

  const queryPreparations = async ({
    fromDate,
    toDate,
    searchValue = searchParams?.search,
    orderBy = searchParams?.order_by,
    orderType = searchParams?.order_type,
  }: QueryPreparationProps) => {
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
      const response = await monthwiseDashboardAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let data = addSerial(response?.data, 1, response?.data?.length);
        data = sortAndGetData(
          data,
          queryParams.order_by,
          queryParams.order_type
        );
        const modifieData = addSerial(data, 1, data?.length);
        setData(modifieData);
        const billedCount = data.reduce(
          (sum: any, item: any) => sum + +item.billed_count,
          0
        );
        const billedAmount = data.reduce(
          (sum: any, item: any) => sum + +item.billed_amount,
          0
        );
        const paymentCount = data.reduce(
          (sum: any, item: any) => sum + +item.payments_count,
          0
        );
        const paymentAmount = data.reduce(
          (sum: any, item: any) => sum + +item.payments_amount,
          0
        );
        const targetAmount = data.reduce(
          (sum: any, item: any) => sum + +item.target_amount,
          0
        );
        const pendingAmount = data.reduce(
          (sum: any, item: any) => sum + +item.pending_amount,
          0
        );

        const result: any = [
          { value: "Total", dolorSymbol: false },
          { value: "", dolorSymbol: false },
          { value: billedCount, dolorSymbol: false },
          { value: billedAmount, dolorSymbol: false },
          { value: paymentCount, dolorSymbol: false },
          { value: paymentAmount, dolorSymbol: false },
          { value: targetAmount, dolorSymbol: false },
          { value: pendingAmount, dolorSymbol: false },
        ];
        setTotalSumValues(result);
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
        monthWiseDashboard={monthWiseDashboard}
        queryPreparations={queryPreparations}
        dateFilterDefaultValue={dateFilterDefaultValue}
        setDateFilterDefaultValue={setDateFilterDefaultValue}
      />
      <ArCoreTable
        data={data}
        columns={monthWiseDashboardColumns}
        loading={loading}
        searchParams={searchParams}
        getData={monthWiseDashboard}
        totalSumValues={totalSumValues}
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};
