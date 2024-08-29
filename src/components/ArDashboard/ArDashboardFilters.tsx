import { changeDateToUTC } from "@/lib/helpers/apiHelpers";
import SearchIcon from "@mui/icons-material/Search";
import { Button, Grid, InputAdornment, TextField } from "@mui/material";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import GlobalDateRangeFilter from "../core/GlobalDateRangeFilter";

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
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    if (params?.get("search")) {
      setSearch(params.get("search") ? (params.get("search") as string) : "");
    }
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
        {pathname?.includes("/ar-dashboard/edit-target") ? (
          <Grid item xs={3}>
            <button
              className="editButton"
              onClick={() => {
                router.back();
              }}
            >
              {/* <svg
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
              </svg> */}
              Back
            </button>
          </Grid>
        ) : (
          <Grid item xs={3}>
            <button
              className="editButton"
              onClick={() => {
                router.push(`/ar-dashboard/edit-target`);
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
          </Grid>
        )}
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
                  onUpdateData({
                    search: e.target.value,
                  });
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
