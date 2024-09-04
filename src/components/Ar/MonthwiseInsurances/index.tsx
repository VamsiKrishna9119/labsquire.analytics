import LoadingComponent from "@/components/core/LoadingComponent";
import { addSerial } from "@/lib/Pipes/addSerial";
import { sortAndGetData } from "@/lib/Pipes/sortAndGetData";
import {
  changeDateToUTC,
  getUniqueMonthsForArInsurances,
} from "@/lib/helpers/apiHelpers";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import MultipleColumnsTableForAr from "@/components/core/Table/MultitpleColumn/MultipleTableColumnForAr";
import { monthwiseInsurancesAPI } from "@/services/ArDashboard/monthwiseInsurancesAPI";
import { monthwiseInsurancesColumns } from "./monthwiseInsurancesColumns";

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
  const [dataForTotalSum, setDataForTotalSum] = useState<any[]>([]);
  const [totalSumValues, setTotalSumValues] = useState<any[]>([]);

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

  const groupInsuranceData = (data: any) => {
    const grouped: any = {};
    data.forEach((entry: any) => {
      const key = entry.insurance_id;
      const payerName = entry.insurance_payer_name;
      const monthYear = entry.month_year;
      if (!grouped[key]) {
        grouped[key] = {
          insurance_id: key,
          insurance_payer_name: payerName,
        };
      }
      if (!grouped[key][monthYear]) {
        grouped[key][monthYear] = [
          entry.billed_count,
          entry.billed_amount,
          entry.payments_count,
          entry.payments_amount,
          entry.target_amount,
          entry.pending_amount,
        ];
      }
    });

    // Convert the grouped object to an array format
    return Object.values(grouped);
  };

  const monthWiseInsurances = async (queryParams: any) => {
    let queryString = prepareURLEncodedParams("", queryParams);
    router.push(`${pathname}${queryString}`);
    setLoading(true);
    try {
      const response = await monthwiseInsurancesAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let uniqueHeaderMonths: any = getUniqueMonthsForArInsurances(
          response?.data
        );
        // setDataForTotalSum(response?.data);

        setHeaderMonths(uniqueHeaderMonths);
        let sortedData = sortAndGetData(
          response?.data,
          queryParams.order_by,
          queryParams.order_type
        );

        let groupData = groupInsuranceData(response?.data);
        const modifieData = addSerial(groupData, 1, groupData?.length);
        let result = calculateMonthlySums(modifieData, uniqueHeaderMonths);
        setDataForTotalSum(result);
        setData(modifieData);
      }
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateMonthlySums = (data: any, headerMonths: any) => {
    const result: any = {};
    headerMonths.forEach((month: any) => {
      // Find the max array length for the month
      const maxLength = Math.max(
        ...data.map((item: any) => item[month]?.length || 0)
      );

      // Initialize the sum array for each month with zeros
      result[month] = Array(maxLength).fill(0);

      data.forEach((item: any) => {
        if (item[month]) {
          item[month].forEach((value: any, index: any) => {
            result[month][index] += value;
          });
        }
      });
    });

    return [result];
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
        headerMonths={headerMonths}
        totalSumValues={dataForTotalSum}
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};
