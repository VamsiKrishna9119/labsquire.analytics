import SearchIcon from "@mui/icons-material/Search";
import { TextField } from "@mui/material";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import { useSearchParams } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import YearAutocompleteFilter from "../core/YearAutocompleteFilter";

const SalesRepsSalariesFilters = ({
    getData,
    dateFilterDefaultValue,
    setDateFilterDefaultValue,
    searchParams
}: any) => {
    const params = useSearchParams();
    const [search, setSearch] = useState("");

    useEffect(() => {
        setSearch(params.get("search") ? (params.get("search") as string) : "");
    }, [params]);

    return (
        <div className="tableFiltersContainer">
            <Grid container alignItems="center">
                <Grid item xs={3}>
                    <h4>Sales Representatives Salaries</h4>
                </Grid>
                <Grid item xs={9}>
                    <ul className="filterLists">
                        <li className="eachFilterLists">
                            <YearAutocompleteFilter
                                getData={getData}
                                defaultYearValue={dateFilterDefaultValue}
                                setDefaultYearValue={setDateFilterDefaultValue}
                                searchParams={searchParams}
                            />
                        </li>
                        <li className="eachFilterLists">
                            <TextField
                                placeholder="Search Marketer Name"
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
                                }}
                            />
                        </li>
                    </ul>
                </Grid>
            </Grid>
        </div>
    );
};

export default SalesRepsSalariesFilters;
