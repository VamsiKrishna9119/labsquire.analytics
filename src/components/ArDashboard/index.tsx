"use client";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import { getListAPI, updateTargetAmountAPI } from "@/services/arDashboardAPIs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import MultipleColumnsTableForSalesRep from "../core/Table/MultitpleColumn/MultipleColumnsTableForSalesRep";
import { ArDashboardColumns } from "./ArDashboardColumns";
import {
  changeDateToUTC,
  getUniqueMonthsForArDashboard,
} from "@/lib/helpers/apiHelpers";
import { ArDashboardFilters } from "./ArDashboardFilters";
import { addSerial } from "@/lib/Pipes/addSerial";
import { sortAndGetData } from "@/lib/Pipes/sortAndGetData";
import { Button } from "@mui/material";
import { UpdateTargetAmount } from "./UpdateTargetAmountDialog";
import { toast, Toaster } from "sonner";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";

export const ArDashBoard = () => {
  const [loading, setLoading] = useState(false);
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
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<any>([]);
  const [targetAmount, setTargetAmount] = useState<any | null>(null);
  const [insuranceItem, setInsuranceItem] = useState<any>();
  const [coloumSums, setColoumnsSums] = useState({});
  const [monthData, setMonthData] = useState<any>({});
  const [id, setId] = useState<any>();
  const [focusedField, setFocusedField] = useState<any>();
  const [yearOptions, setYearOptions] = useState<any>([]);
  const [monthsArray, setMonthsArray] = useState<any>([
    "jan",
    "feb",
    "mar",
    "apr",
  ]);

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

  console.log(yearOptions, "year options");

  const getArDahboardList = async (queryParams: any) => {
    setLoading(true);
    try {
      const { search, ...updatedQueyParams } = queryParams;

      let queryString = prepareURLEncodedParams("", updatedQueyParams);
      router.push(`${pathname}${queryString}`);
      const response = await getListAPI(updatedQueyParams);
      if (response.status == 200 || response.status == 201) {
        setCompleteArDashboardData(response?.data);
        let uniqueMonths = getUniqueMonthsForArDashboard(response?.data);
        console.log(uniqueMonths, "year options unique");

        let monthyears = uniqueMonths.map((item: any) => {
          return { month: item };
        });
        setYearOptions(uniqueMonths);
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
          { value: billedAmount, dolorSymbol: true },
          { value: expectedAmount, dolorSymbol: true },
          { value: clearedAmount, dolorSymbol: true },
          { value: pendingAmount, dolorSymbol: true },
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
      { value: billedAmount, dolorSymbol: true },
      { value: expectedAmount, dolorSymbol: true },
      { value: clearedAmount, dolorSymbol: true },
      { value: pendingAmount, dolorSymbol: true },
    ];
    setTotalSumValues(result);
  };

  console.log(monthData, "monthsData");

  const updateTargetAmount = async (row: any) => {
    setErrors([]);
    try {
      let payload = {
        targets: row?.length
          ? row.map((item: any) => {
              return {
                id: item?.id,
                target_amount: monthData["06-2024_s"]
                  ? monthData["06-2024_s"]
                  : null,
              };
            })
          : [],
      };
      const response = await updateTargetAmountAPI(payload);
      if (response?.status == 200 || response?.status == 201) {
        getArDahboardList({});
        handleClose();
        toast.success(response?.message);
      } else if (response.status == 422) {
        setErrors(response?.error_data["targets.0.target_amount"]);
      } else if (response?.status == 500) {
        handleClose();
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const onTargetAountChange = (event: any) => {
    const amount = event?.target?.value;
    setTargetAmount(amount);
  };

  // const updateTargets = async (id: any) => {
  //   setLoading(true);
  //   try {
  //     let body = {
  //       ...monthData,
  //     };

  //     const response = await updateTargetAmountAPI(body);
  //     if (response.status == 200 || response.status == 201) {
  //       toast.success(response.message);
  //       handleClose();
  //       setMonthData({});
  //       setId(null);
  //       await queryPreparations({
  //         year: searchParams?.year,
  //         search: searchParams?.search,
  //       });
  //     } else {
  //       toast.error(response.message);
  //     }
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const actionColumn = [
    {
      accessorFn: (row: any) => row.actions,
      id: "actions",
      header: () => <span style={{ whiteSpace: "nowrap" }}>Actions</span>,
      footer: (props: any) => props.column.id,
      width: "200px",
      maxWidth: "200px",
      minWidth: "200px",
      cell: (info: any) => {
        return (
          <span>
            {
              <Button
                onClick={() => {
                  setTargetAmount(null);
                  setInsuranceItem(info?.row?.original);
                  handleClickOpen();
                }}
              >
                Update
              </Button>
            }
          </span>
        );
      },
    },
  ];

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
      {/* <MultipleColumnsTableForSalesRep
        loading={loading}
        data={arDashboarData}
        columns={[...arDashboardColumns, ...actionColumn]}
        totalSumValues={totalSumValues}
        searchParams={searchParams}
        getData={onUpdateData}
      /> */}
      <MultipleColumnsTableForTargets
        data={arDashboarData}
        columns={ArDashboardColumns({
          handleClickOpen,
          handleClose,
          open,
          setMonthData,
          monthData,
          setId,
          id,
          onUpdateData,
          setFocusedField,
          focusedField,
          setMonthsArray,
          yearOptions,
          updateTargetAmount,
        })}
        loading={loading}
        searchParams={searchParams}
        getData={onUpdateData}
        totalSumValues={totalSumValues}
        anotherSumValues={totalSumValues}
      />
      {/* <UpdateTargetAmount
        open={open}
        handleClose={handleClose}
        updateTargetAmount={updateTargetAmount}
        onTargetAountChange={onTargetAountChange}
        errors={errors}
      /> */}
      <Toaster richColors closeButton position="top-right" />
    </div>
  );
};
