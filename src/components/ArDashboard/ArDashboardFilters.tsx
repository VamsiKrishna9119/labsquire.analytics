import { Grid, InputAdornment, TextField } from "@mui/material";
import GlobalDateRangeFilter from "../core/GlobalDateRangeFilter";
import { changeDateToUTC } from "@/lib/helpers/apiHelpers";
import { useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";

export const ArDashboardFilters = ({
  totalSumValues,
  completeData,
  onUpdateData,
  queryPreparations,
  dateFilterDefaultValue,
  setDateFilterDefaultValue,
  getArDahboardList,
}: any) => {
  const params = useSearchParams();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const router: any = useRouter();
  useEffect(() => {
    // setSearch(params.get("search") ? (params.get("search") as string) : "");
    setSearch("medicare");
    console.log(params.get("search") as string, "default search");
    setStatus(params.get("status") ? (params.get("status") as string) : "all");
  }, [params]);

  const onChangeData = (fromDate: any, toDate: any) => {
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
          <h4>AR Dashboard</h4>
        </Grid>
        <Grid item xs={9}>
          <ul className="filterLists">
            <li className="eachFilterLists">
              <GlobalDateRangeFilter
                onChangeData={onChangeData}
                dateFilterDefaultValue={dateFilterDefaultValue}
              />
            </li>
            <li className="eachFilterLists">
              <TextField
                placeholder="Search Insurance Payor Name"
                type="search"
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
                  onUpdateData({ search: e.target.value });
                }}
              />
            </li>
            {/* <li className="eachFilterLists">
              <ExportButton
                onClick={() => {
                  exportToExcelInsurancesTable(completeData, totalSumValues);
                }}
                disabled={completeData?.length == 0 ? true : false}
              />
            </li> */}
          </ul>
        </Grid>
      </Grid>
    </div>
  );
};
