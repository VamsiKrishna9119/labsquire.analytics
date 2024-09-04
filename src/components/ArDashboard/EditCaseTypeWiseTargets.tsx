import {
  getInsuranceListAPI,
  updateTargetAmountAPI,
} from "@/services/arDashboardAPIs";
import dayjs from "dayjs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { addSerial } from "@/lib/Pipes/addSerial";
import { IconButton, InputAdornment, TextField, Tooltip } from "@mui/material";
import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import {
  formatDateToMonthName,
  getUniqueMonthsForArDashboard,
} from "@/lib/helpers/apiHelpers";
import { caseTypesData } from "@/lib/constants";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { toast } from "sonner";
import { getTotalSumOfColmnsWithMonths } from "@/lib/helpers/sumsForTableColumns";

export const EditCaseTypeWiseTargets = () => {
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState<any>({});
  const params = useSearchParams();
  const [data, setData] = useState<any>([]);
  const [defaultYearValue, setDefaultYearValue] = useState<any>();
  const [totalSumValues, setTotalSumValues] = useState<any>([]);
  const [coloumSums, setColoumnsSums] = useState({});
  const [headerMonths, setHeaderMonths] = useState<any[]>([]);
  const [monthData, setMonthData] = useState<any>([]);
  const [focusedField, setFocusedField] = useState("");
  const [open, setOpen] = useState(false);
  const [id, setId] = useState<any>();
  const pathname = usePathname();
  const router = useRouter();

  const queryPreparations = async ({
    month,
    searchValue = searchParams?.search,
    orderBy = searchParams?.order_by,
    orderType = searchParams?.order_type,
  }: any) => {
    let queryParams: any = {
      from_date: "2024-06",
      to_date: "2024-06",
    };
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
      const response: any = await getInsuranceListAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let groupData = addSerial(response.data, 1, response?.data?.length);
        let uniqueMonths = getUniqueMonthsForArDashboard(response?.data);
        setHeaderMonths(uniqueMonths);
        setData(groupData);

        let monthWise = response?.data?.map((item: any) => item?.month_wise);

        let caseTypeWise = monthWise?.map(
          (item: any) => item[0]?.case_type_wise
        );

        let caseTypeWiseSum = caseTypeWise?.map((item: any) => item[0]);

        let caseUniqueTypesTargets = Array.from(new Set(caseTypeWiseSum));

        let totalTarget = caseTypeWiseSum.reduce((a: any, b: any) => a + b, 0);

        console.log(totalTarget, "totalTarget");
        console.log(caseUniqueTypesTargets, "caseUniqueTypesTargets");

        let total = getTotalSumOfColmnsWithMonths(
          response?.data,
          "targeted_amount",
          "received_amount"
        );
        setTotalSumValues(total);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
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
        return (
          <span style={{ cursor: "pointer" }}>
            {info.row.original.insurance_payer_name}
          </span>
        );
      },
    },
  ];

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    let monthDetails = [...monthData];
    if (monthDetails?.some((item: any) => item?.mapping_key == name)) {
      const updatedDetails = monthDetails.map((detail: any, i: any) => {
        if (detail["mapping_key"] == name) {
          return {
            ...detail,
            ["expected_amount"]: +value,
          };
        }
        return detail;
      });
      setMonthData(updatedDetails);
    } else {
      let detailsArray = [
        ...monthDetails,
        {
          mapping_key: name,
          expected_amount: +value,
          case_type_id: 0,
          case_type_name:
            caseTypesData.find((item: any) => item.value == name)?.title ||
            name,
          claim_count: 0,
          target_id: monthDetails[0]?.target_id || 0,
          total_cleared_amount: 0,
        },
      ];
      setMonthData(detailsArray);
    }
  };

  const updateTargetAmount = async (row: any) => {
    const obj: any = {
      id: row[0].target_id,
    };
    row.forEach(
      (value: any, index: any) =>
        (obj[value.mapping_key] = value.expected_amount)
    );

    try {
      let payload = {
        targets: [
          {
            id: row[0].target_id,
            uti: obj?.uti ? obj?.uti : 0,
            wound: obj?.wound ? obj?.wound : 0,
            tox: obj?.tox ? obj?.tox : 0,
            rpp: obj?.rpp ? obj?.rpp : 0,
            clinical: obj?.clinical ? obj?.clinical : 0,
            gastro: obj?.gastro ? obj?.gastro : 0,
            nail: obj?.nail ? obj?.nail : 0,
            covid: obj?.covid ? obj?.covid : 0,
            covid_flu: obj?.covid_flu ? obj?.covid_flu : 0,
            diabetes: obj?.diabetes ? obj?.diabetes : 0,
            ua: obj?.ua ? obj?.ua : 0,
            pgx: obj?.pgx ? obj?.pgx : 0,
            pul: obj?.pul ? obj?.pul : 0,
            pad: obj?.pad ? obj?.pad : 0,
            card: obj?.card ? obj?.card : 0,
            cgx: obj?.cgx ? obj?.cgx : 0,
            gti_sti: obj?.gti_sti ? obj?.gti_sti : 0,
            gti_womens_health: obj?.gti_womens_health
              ? obj?.gti_womens_health
              : 0,
          },
        ],
      };

      const response = await updateTargetAmountAPI(payload);
      if (response?.status == 200 || response?.status == 201) {
        handleClose();
        setId(null);
        queryPreparations({});
        toast.success(response?.message);
      } else {
        toast.error(response?.message);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const getCaseTypeBasedTargets = (rowData: any, caseType: string) => {
    let rowDetails: any = [...rowData];
    let targetValue = rowDetails?.[0]?.case_type_wise?.find(
      (item: any) => item.mapping_key == caseType
    );
    return targetValue?.expected_amount / targetValue?.claim_count || 0;
  };

  const isFirstEditableField = (name: string) => {
    return focusedField === "" || focusedField === name;
  };

  const handleFocus = (name: string) => {
    setFocusedField(name);
  };

  console.log(monthData, "monthData");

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
          return (
            <div>
              <span style={{ whiteSpace: "nowrap", textWrap: "wrap" }}>
                {open && id == info.row?.original?.insurance_id ? (
                  <TextField
                    variant="outlined"
                    size="small"
                    sx={{
                      "& .MuiInputBase-root": {
                        height: "26px",
                        fontSize: "12px",
                        padding: "0.5px 15px",
                        backgroundColor: "#ffffff",
                        borderRadius: "4px",
                        overflow: "hidden",
                        border: "none",
                      },
                    }}
                    onFocus={() => handleFocus(`${casetype?.value}`)}
                    autoFocus={isFirstEditableField(`${casetype?.value}`)}
                    // disabled={`${casetype?.value}_s` == "total_s"}
                    name={`${casetype?.value}`}
                    value={
                      monthData?.find((item: any) => {
                        return item?.["mapping_key"] == casetype?.value;
                      })?.expected_amount
                    }
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment
                          sx={{
                            fontSize: "14px!important",
                            "& .MuiTypography-root ": {
                              fontSize: "14px!important",
                            },
                          }}
                          position="start"
                        >
                          $
                        </InputAdornment>
                      ),
                    }}
                  />
                ) : (
                  getCaseTypeBasedTargets(
                    info.row.original.month_wise,
                    casetype?.value
                  )
                )}
              </span>
            </div>
          );
        },
      })),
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
            >
              {open && id === info.row.original.insurance_id ? (
                <>
                  <Tooltip title={"Save"}>
                    <IconButton
                      sx={{ padding: "2px" }}
                      onClick={() => {
                        updateTargetAmount(monthData);
                      }}
                    >
                      <SaveIcon color="success" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title={"Cancel"}>
                    <IconButton
                      onClick={() => {
                        handleClose();
                        setMonthData(null);
                        setId(null);
                      }}
                      sx={{ padding: "2px" }}
                    >
                      <CloseIcon color="error" />
                    </IconButton>
                  </Tooltip>
                </>
              ) : (
                <button
                  className="editButton"
                  onClick={() => {
                    handleClickOpen();
                    setMonthData(
                      info.row.original?.month_wise[0]?.case_type_wise
                    );
                    setId(info.row.original.insurance_id);
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    width="24"
                  >
                    <path d="M0 0h24v24H0z" fill="none" />
                    <path
                      d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
                      fill="#fff"
                    />
                  </svg>
                  Edit
                </button>
              )}
            </div>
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
