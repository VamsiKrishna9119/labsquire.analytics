import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { addSerial } from "@/lib/Pipes/addSerial";
import { changeDateToUTC } from "@/lib/helpers/apiHelpers";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import { sortAndGetData } from "@/lib/Pipes/sortAndGetData";
import { monthwiseDashboardAPI } from "@/services/ArDashboard/monthwiseDasboardAPI";
import LoadingComponent from "@/components/core/LoadingComponent";
import ArCoreTable from "@/components/core/Table/SingleColumn/ArCoreTable";
import { monthwiseInsurancePaymentsColumns } from "./monthwiseInsurancePaymentsColumns";
import { monthwiseInsurancePaymentsAPI } from "@/services/ArDashboard";
import { MonthwiseInsurancePaymentsFilters } from "./MonthwiseInsurancePaymentsFilters";

const ArInsuranceMonthPayments = () => {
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
    searchValue = searchParams?.insurance_id,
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
      queryParams["insurance_id"] = searchValue;
    }
    if (orderBy) {
      queryParams["order_by"] = orderBy;
    }
    if (orderType) {
      queryParams["order_type"] = orderType;
    }

    try {
      await monthwiseInsurancePayments(queryParams);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const monthwiseInsurancePayments = async (queryParams: any) => {
    let queryString = prepareURLEncodedParams("", queryParams);
    router.push(`${pathname}${queryString}`);
    setLoading(true);
    try {
      const response = await monthwiseInsurancePaymentsAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let data = response?.data;
        data = sortAndGetData(
          data,
          queryParams.order_by,
          queryParams.order_type
        );
        const modifieData = addSerial(data, 1, data?.length);
        setData(modifieData);
        const paymentCount = data.reduce(
          (sum: any, item: any) => sum + +item.payment_amount,
          0
        );

        const result: any = [
          { value: "Total", dolorSymbol: false },
          { value: "", dolorSymbol: false },
          { value: "", dolorSymbol: false },
          { value: "", dolorSymbol: false },
          { value: paymentCount, dolorSymbol: false },
          { value: "", dolorSymbol: false },
          { value: "", dolorSymbol: false },
          { value: "", dolorSymbol: false },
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
      <h1>AR - Monthwise Insurance Payments</h1>
      <MonthwiseInsurancePaymentsFilters
        monthwiseInsurancePayments={monthwiseInsurancePayments}
        queryPreparations={queryPreparations}
        dateFilterDefaultValue={dateFilterDefaultValue}
        setDateFilterDefaultValue={setDateFilterDefaultValue}
        data={data}
      />
      <ArCoreTable
        data={data}
        columns={monthwiseInsurancePaymentsColumns}
        loading={loading}
        searchParams={searchParams}
        getData={monthwiseInsurancePayments}
        totalSumValues={totalSumValues}
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};
export default ArInsuranceMonthPayments;
