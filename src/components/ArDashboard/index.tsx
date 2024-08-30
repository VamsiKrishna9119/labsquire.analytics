import { getInsuranceListAPI } from "@/services/arDashboardAPIs";
import { prepareURLEncodedParams } from "../utils/prepareUrlEncodedParams";
import { addSerial } from "@/lib/Pipes/addSerial";
import {
  getUniqueCaseTypes,
  getUniqueMonthsForArDashboard,
} from "@/lib/helpers/apiHelpers";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import BillingAndRevenueCoreTable from "../core/Table/BillingAndRevenueCoreTable";
import { AllInsuranceListColumns } from "./AllInsuranceListColumns";
import { caseTypesData } from "@/lib/constants";
import LoadingComponent from "../core/LoadingComponent";

export const AllInsuranceList = () => {
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState<any>({});
  const [headerMonths, setHeaderMonths] = useState<any[]>([]);
  const [data, setData] = useState<any>([]);
  const [totalSumValues, setTotalSumValues] = useState<any>([]);
  const [headerCaseTypes, setHeaderCaseTypes] = useState<any>([]);

  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const queryPreparations = async ({
    month,
    searchValue = searchParams?.search,
    orderBy = searchParams?.order_by,
    orderType = searchParams?.order_type,
  }: any) => {
    // const currentMonthYear = dayjs().format("MM-YYYY");
    let queryParams: any = {
      // month: currentMonthYear,
      // general_sales_reps_exclude_count: false,
      // from_date: "2024-06",
      // to_date: "2024-06",
    };
    // if (month) {
    //   queryParams["month"] = month;
    // }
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
      await getInsuranceList(queryParams);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getInsuranceList = async (queryParams: any) => {
    let queryString = prepareURLEncodedParams("", queryParams);
    router.push(`${pathname}${queryString}`);
    try {
      const response = await getInsuranceListAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let groupData = addSerial(response.data, 1, response?.data?.length);
        let uniqueMonths = getUniqueMonthsForArDashboard(response?.data);
        let uniqueCaseTypes = getUniqueCaseTypes(response?.data);
        setHeaderCaseTypes(uniqueCaseTypes);

        setHeaderMonths(uniqueMonths);

        setData(groupData);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    setSearchParams(
      Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
    );
  }, [params]);

  useEffect(() => {
    queryPreparations({
      month: searchParams?.month,
      searchValue: searchParams?.search,
    });
    // if (searchParams?.month) {
    //   setDefaultYearValue({ month: searchParams.month });
    // }
  }, []);

  return (
    <div>
      <h1>All Insurance List</h1>
      <BillingAndRevenueCoreTable
        data={data}
        columns={AllInsuranceListColumns({ headerCaseTypes, data })}
        totalSumValues={totalSumValues}
        loading={loading}
        headerMonths={headerMonths}
        tabValue={searchParams?.tab}
        // rowTotalSum={rowTotalSum}
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};
