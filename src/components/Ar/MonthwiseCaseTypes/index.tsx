import LoadingComponent from "@/components/core/LoadingComponent";
import MultipleColumnsTableForAr from "@/components/core/Table/MultitpleColumn/MultipleTableColumnForAr";
import { addSerial } from "@/lib/Pipes/addSerial";
import { changeDateToUTC } from "@/lib/helpers/apiHelpers";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import { monthwiseCaseTypesAPI } from "@/services/ArDashboard/monthwiseCaseTypesAPI";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MonthwiseCaseTypeFilter } from "./MonthwiseCaseTypeFilters";
import { monthwiseCaseTypesColumns } from "./monthwiseCaseTypesColumns";
import { unique } from "next/dist/build/utils";

interface CaseTypeWise {
  case_type_id: number;
  case_type_name: string;
  payments_count: number;
  payments_amount: number;
  billed_count: number;
  billed_amount: number;
  target_amount: number;
  pending_amount: number;
  month?: string; // Optional in the initial data but required in the transformed data
}

// Interface for each month's data
interface MonthData {
  month: string;
  case_type_wise: CaseTypeWise[];
}

type TransformedData = CaseTypeWise[];

export const MonthWiseCaseTypeDetails = () => {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [data, setData] = useState<MonthData[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
  );
  const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<Date[]>(
    []
  );
  const [headerMonths, setHeaderMonths] = useState<any>([]);
  const [totalSum, setTotalSum] = useState<any>([]);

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
      await monthWiseCaseTypes(queryParams);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getGroupWiseCaseTypesData = (data: any) => {
    let caseTypeWiseArray: any = [];

    data.forEach((data: any) => {
      const { month, case_type_wise } = data;
      case_type_wise.forEach((caseType: any) => {
        caseType.month = month;
        caseTypeWiseArray.push(caseType);
      });
    });

    const groupedData: any = {};
    caseTypeWiseArray?.forEach((item: any) => {
      const {
        case_type_id,
        case_type_name,
        month,
        billed_amount,
        billed_count,
        payments_amount,
        payments_count,
        pending_amount,
        target_amount,
      } = item;
      if (!groupedData[case_type_id]) {
        groupedData[case_type_id] = { case_type_id, case_type_name };
      }
      const formattedMonth = month.replace(/\s/g, "");
      groupedData[case_type_id][formattedMonth] = [
        billed_count,
        billed_amount,
        payments_count,
        payments_amount,
        pending_amount,
        target_amount,
      ];
    });

    const sortedData = Object.values(groupedData).sort((a: any, b: any) => {
      return a.case_type_name.localeCompare(b.case_type_name);
    });
    return sortedData;
  };

  const monthWiseCaseTypes = async (queryParams: any) => {
    let queryString = prepareURLEncodedParams("", queryParams);
    router.push(`${pathname}${queryString}`);
    setLoading(true);
    try {
      const response = await monthwiseCaseTypesAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let uniqueMonths = response?.data?.map((item: any) => item?.month);
        // await calculateMonthlySums(response?.data, uniqueMonths);
        setHeaderMonths(response?.data?.map((item: any) => item?.month));
        let groupData = getGroupWiseCaseTypesData(response?.data);
        // let sortedData = sortAndGetData(
        //   data,
        //   queryParams.order_by,
        //   queryParams.order_type
        // );
        const modifieData = addSerial(groupData, 1, data?.length);
        let result = calculateMonthlySums(modifieData, uniqueMonths);
        setTotalSum(result);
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
      <MonthwiseCaseTypeFilter
        monthWiseDashboard={monthWiseCaseTypes}
        queryPreparations={queryPreparations}
        dateFilterDefaultValue={dateFilterDefaultValue}
        setDateFilterDefaultValue={setDateFilterDefaultValue}
      />
      <MultipleColumnsTableForAr
        data={data}
        columns={monthwiseCaseTypesColumns({ headerMonths })}
        loading={loading}
        searchParams={searchParams}
        totalSum={totalSum}
        getData={monthWiseCaseTypes}
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};
