import ArGlobalDateRangeFilter from "@/components/core/ArGlobalYearFilter";
import { changeDateToUTC } from "@/lib/helpers/apiHelpers";
import { InputAdornment, TextField } from "@mui/material";
import Grid from "@mui/material/Grid";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";

export const MonthwiseInsurancePaymentsFilters = ({
  monthwiseInsurancePayments,
  queryPreparations,
  dateFilterDefaultValue,
  setDateFilterDefaultValue,
}: any) => {
  const params = useSearchParams();
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const router: any = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    setSearch(params.get("search") ? (params.get("search") as string) : "");
    setStatus(params.get("status") ? (params.get("status") as string) : "all");
  }, [params]);

  const onChangeData = (fromDate: Date, toDate: Date) => {
    if (fromDate) {
      queryPreparations({ fromDate, toDate });
      setDateFilterDefaultValue(changeDateToUTC(fromDate, toDate));
    } else {
      setDateFilterDefaultValue("", "");
      queryPreparations({});
    }
  };
  return (
    <div className="tableFiltersContainer">
      <Grid container alignItems="center">
        <Grid item xs={3}>
          <h4>
            {pathname?.includes("/ar-dashboard")
              ? "Ar Monthwise Dashboard"
              : pathname?.includes("/ar-insurance")
              ? "Ar Monthwise Insurances"
              : ""}
          </h4>
        </Grid>
        <Grid item xs={9}>
          <ul className="filterLists">
            <li className="eachFilterLists">
              <ArGlobalDateRangeFilter
                onChangeData={onChangeData}
                dateFilterDefaultValue={dateFilterDefaultValue}
              />
            </li>
            <li className="eachFilterLists">
              <TextField
                placeholder="Search Case Types"
                type="search"
                sx={{ cursor: "pointer" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                value={search}
                className="formItemInput"
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setSearch(e.target.value);
                  monthwiseInsurancePayments({ search: e.target.value });
                }}
              />
            </li>
            {/* <li className="eachFilterLists">
              <ExportButton
                onClick={() => {
                  exportToExcelCaseTypesTable(completeData, totalSumValues);
                }}
                disabled={completeData?.length === 0 ? true : false}
              />
            </li> */}
          </ul>
        </Grid>
      </Grid>
    </div>
  );
};
