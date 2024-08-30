import { addSerial } from "@/lib/Pipes/addSerial";
import {
  getUniqueCaseTypes,
  getUniqueMonthsForArDashboard,
} from "@/lib/helpers/apiHelpers";
import { getInsuranceListAPI } from "@/services/arDashboardAPIs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import LoadingComponent from "../core/LoadingComponent";
import BillingAndRevenueCoreTable from "../core/Table/BillingAndRevenueCoreTable";
import { prepareURLEncodedParams } from "../utils/prepareUrlEncodedParams";
import { AllInsuranceListColumns } from "./AllInsuranceListColumns";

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
    searchValue = searchParams?.search,
    orderBy = searchParams?.order_by,
    orderType = searchParams?.order_type,
  }: any) => {
    let queryParams: any = {};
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
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};
