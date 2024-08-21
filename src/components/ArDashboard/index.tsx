"use client";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import { getListAPI } from "@/services/arDashboardAPIs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import MultipleColumnsTableForSalesRep from "../core/Table/MultitpleColumn/MultipleColumnsTableForSalesRep";
import { arDashboardColumns } from "./ArDashboardColumns";
import { changeDateToUTC } from "@/lib/helpers/apiHelpers";
import { ArDashboardFilters } from "./ArDashboardFilters";
import { addSerial } from "@/lib/Pipes/addSerial";
import { sortAndGetData } from "@/lib/Pipes/sortAndGetData";

export const ArDashBoard = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
  );
  const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<any>();
  const [completeArDashboardData, setCompleteArDashboardData] = useState([]);
  const [arDashboarData, setArDashboardData] = useState([]);

  const [totalSumValues, setTotalSumValues] = useState<any>([]);

  const queryPreparations = async ({
    fromDate,
    toDate,
    searchValue = searchParams?.search,
    orderBy = searchParams?.order_by,
    orderType = searchParams?.order_type,
  }: any) => {
    let queryParams: any = {};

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
      await getArDahboardList(queryParams);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getArDahboardList = async (queryParams: any) => {
    setLoading(true);
    try {
      const { search, ...updatedQueyParams } = queryParams;

      let queryString = prepareURLEncodedParams("", updatedQueyParams);
      router.push(`${pathname}${queryString}`);
      const response = await getListAPI(updatedQueyParams);
      if (response.status == 200 || response.status == 201) {
        setCompleteArDashboardData(response?.data);
        let data = response?.data;
        if (queryParams.search) {
          data = data.filter(
            (item: any) =>
              item.insurance_payor_name
                ?.toLowerCase()
                ?.includes(search?.toLowerCase()?.trim()) ||
              item.facility_name
                ?.toLowerCase()
                ?.includes(search?.toLowerCase()?.trim())
          );
        }
        data = sortAndGetData(
          data,
          queryParams.order_by,
          queryParams.order_type
        );
        const modifieData = addSerial(data, 1, data?.length);
        setArDashboardData(modifieData);

        const billedAmount = data.reduce(
          (sum: any, item: any) => sum + +item.billed_amount,
          0
        );

        const expectedAmount = data.reduce(
          (sum: any, item: any) => sum + +item.expected_amount,
          0
        );
        const clearedAmount = data.reduce(
          (sum: any, item: any) => sum + +item.cleared_amount,
          0
        );

        const pendingAmount = data.reduce(
          (sum: any, item: any) => sum + +item.pending_amount,
          0
        );

        const result = [
          { value: "Total", dolorSymbol: false },
          { value: null, dolorSymbol: false },
          { value: billedAmount, dolorSymbol: false },
          { value: expectedAmount, dolorSymbol: false },
          { value: clearedAmount, dolorSymbol: false },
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
    if (params.get("from_date")) {
      queryParams["from_date"] = params.get("from_date");
    }
    if (params.get("to_date")) {
      queryParams["to_date"] = params.get("to_date");
    }

    router.push(`${pathname}${prepareURLEncodedParams("", queryParams)}`);
    let data = [...completeArDashboardData];

    if (orderBy && orderType) {
      data = sortAndGetData(data, orderBy, orderType);
      if (search) {
        data = data.filter(
          (item: any) =>
            item.insurance_payor_name
              ?.toLowerCase()
              ?.includes(search?.toLowerCase()?.trim()) ||
            item.facility_name
              ?.toLowerCase()
              ?.includes(search?.toLowerCase()?.trim())
        );
      }
    } else {
      data = [...completeArDashboardData];
      if (search) {
        data = data.filter(
          (item: any) =>
            item.insurance_payor_name
              ?.toLowerCase()
              ?.includes(search?.toLowerCase()?.trim()) ||
            item.facility_name
              ?.toLowerCase()
              ?.includes(search?.toLowerCase()?.trim())
        );
      }
    }
    const modifieData = addSerial(data, 1, data?.length);
    setArDashboardData(modifieData);

    const billedAmount = data.reduce(
      (sum: any, item: any) => sum + +item.billed_amount,
      0
    );
    const expectedAmount = data.reduce(
      (sum: any, item: any) => sum + +item.expected_amount,
      0
    );
    const clearedAmount = data.reduce(
      (sum: any, item: any) => sum + +item.cleared_amount,
      0
    );
    const pendingAmount = data.reduce(
      (sum: any, item: any) => sum + +item.pending_amount,
      0
    );

    const result: any = [
      { value: "Total", dolorSymbol: false },
      { value: null, dolorSymbol: false },
      { value: billedAmount, dolorSymbol: false },
      { value: expectedAmount, dolorSymbol: false },
      { value: clearedAmount, dolorSymbol: false },
      { value: pendingAmount, dolorSymbol: false },
    ];
    setTotalSumValues(result);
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
    });
    if (searchParams?.from_date) {
      setDateFilterDefaultValue(
        changeDateToUTC(searchParams?.from_date, searchParams?.to_date)
      );
    }
  }, []);

  return (
    <div>
      <h1>AR Dashboard</h1>
      <ArDashboardFilters
        totalSumValues={totalSumValues}
        queryPreparations={queryPreparations}
        onUpdateData={onUpdateData}
        dateFilterDefaultValue={dateFilterDefaultValue}
        setDateFilterDefaultValue={setDateFilterDefaultValue}
        getArDahboardList={getArDahboardList}
      />
      <MultipleColumnsTableForSalesRep
        loading={loading}
        data={arDashboarData}
        columns={arDashboardColumns}
        totalSumValues={totalSumValues}
        searchParams={searchParams}
        getData={onUpdateData}
      />
    </div>
  );
};
