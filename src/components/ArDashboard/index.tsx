import { getInsuranceListAPI } from "@/services/arDashboardAPIs";
import dayjs from "dayjs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { addSerial } from "@/lib/Pipes/addSerial";
import { Tooltip } from "@mui/material";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import {
  formatDateToMonthName,
  getUniqueMonthsForArDashboard,
} from "@/lib/helpers/apiHelpers";
import { caseTypesData } from "@/lib/constants";

export const ArCaseTypeWiseTargets = () => {
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState<any>({});
  const params = useSearchParams();
  const [data, setData] = useState<any>([]);
  const [defaultYearValue, setDefaultYearValue] = useState<any>();
  const [totalSumValues, setTotalSumValues] = useState<any>([]);
  const [coloumSums, setColoumnsSums] = useState({});
  const [headerMonths, setHeaderMonths] = useState<any[]>([]);
  // const [caseTypesData, setCaseTypeData] = useState<any>([]);
  const pathname = usePathname();
  const router = useRouter();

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
      from_date: "2024-06",
      to_date: "2024-06",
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
        setHeaderMonths(uniqueMonths);
        // setCaseTypeData(response?.data[0]?.month_wise[0]?.["case_type_wise"]);
        setData(groupData);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const columnDef = [
    {
      accessorFn: (row: any) => row.serial,
      id: "id",
      header: () => <span>S.No</span>,
      footer: (props: any) => props.column.id,
      width: "60px",
      minWidth: "60px",
      maxWidth: "60px",
    },
    {
      accessorFn: (row: any) => row.insurance_payer_name,
      id: "insurance_payer_name",

      header: () => (
        <span style={{ whiteSpace: "nowrap" }}>INSURANCE PAYER NAME</span>
      ),
      footer: (props: any) => props.column.id,
      width: "220px",
      maxWidth: "220px",
      minWidth: "220px",
      cell: (info: any) => {
        console.log(info, "info");

        return (
          <span style={{ cursor: "pointer" }}>
            {info.row.original.insurance_payer_name}
          </span>
        );
      },
    },
  ];

  const getCaseTypeBasedTargets = (rowData: any, caseType: string) => {
    let rowDetails: any = [...rowData];
    let targetValue = rowDetails?.[0]?.case_type_wise?.find(
      (item: any) => item.mapping_key == caseType
    );
    return targetValue?.expected_amount || 0;
  };

  let additionalColumns: any = headerMonths?.map((item: any) => ({
    accessorFn: (row: any) => row.month?.[item],
    header: (props: any) => (
      <div style={{ textAlign: "center", margin: "auto" }}>
        <span style={{ whiteSpace: "nowrap" }}>
          {formatDateToMonthName(item)}
        </span>
      </div>
    ),
    id: item,
    width: "800px",
    columns: [
      ...caseTypesData?.map((casetype: any, caseIndex: number) => ({
        accessorFn: (row: any) => row.month[item][casetype.value],
        header: () => (
          <span style={{ whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
            {casetype.title}
          </span>
        ),
        id: `${item}-${casetype.value}`,
        width: "300px",
        maxWidth: "300px",
        minWidth: "300px",
        cell: (info: any) => {
          console.log(info.row.original.month_wise, "inffdfdfdsfo");
          return (
            <div>
              <span style={{ whiteSpace: "nowrap", textWrap: "wrap" }}>
                {getCaseTypeBasedTargets(
                  info.row.original.month_wise,
                  casetype?.value
                )}
              </span>
            </div>
          );
        },
      })),
      {
        header: () => <span style={{ whiteSpace: "nowrap" }}>TOTAL</span>,
        accessorFn: (row: any) => row.original.total,
        id: `rowTotal`,
        width: "200px",
        cell: (info: any) => {
          return <div></div>;
        },
      },

      {
        header: () => <span style={{ whiteSpace: "nowrap" }}>ACTIONS</span>,
        accessorFn: (row: any) => row.original.monthwiseData[item],
        id: `actions`,
        width: "200px",
        cell: (info: any) => {
          return (
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                cursor: "pointer",
                gap: "0.5rem",
              }}
            ></div>
          );
        },
      },
    ],
  }));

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
    if (searchParams?.month) {
      setDefaultYearValue({ month: searchParams.month });
    }
  }, []);
  return (
    <div>
      <h1>Ar Dashboard</h1>

      <MultipleColumnsTableForTargets
        data={data}
        columns={[...columnDef, ...additionalColumns]}
        loading={loading}
        searchParams={searchParams}
        getData={getInsuranceList}
        totalSumValues={coloumSums}
        anotherSumValues={totalSumValues}
      />
    </div>
  );
};
