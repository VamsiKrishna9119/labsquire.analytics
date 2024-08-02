import SearchIcon from "@mui/icons-material/Search";
import { Checkbox, FormControlLabel, TextField } from "@mui/material";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import { useSearchParams } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import YearAutocompleteFilter from "../core/YearAutocompleteFilter";

const SalesRepsSalariesFilters = ({
    getData,
    dateFilterDefaultValue,
    setDateFilterDefaultValue,
    searchParams,
    setMonthsArray,
    monthsArray
}: any) => {
    const params = useSearchParams();
    const [search, setSearch] = useState("");
    const [quarters, setQuarters] = useState({
        q1: true,
        q2: false,
        q3: false,
    });

    const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>, months: string[]) => {
        const { name, checked } = event.target;
        const updatedQuarters = {
            ...quarters,
            [name]: checked,
        };
        setQuarters(updatedQuarters);

        // Update the monthsArray based on the checked quarters
        const updatedMonthsArray: string[] = [];
        if (updatedQuarters.q1) {
            updatedMonthsArray.push("jan", "feb", "mar", "apr");
        }
        if (updatedQuarters.q2) {
            updatedMonthsArray.push("may", "jun", "jul", "aug");
        }
        if (updatedQuarters.q3) {
            updatedMonthsArray.push("sep", "oct", "nov", "dec");
        }
        setMonthsArray(updatedMonthsArray);
    };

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
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={quarters.q1}
                                        onChange={(event) => {
                                            handleCheckboxChange(event, ["jan", "feb", "mar", "apr"])
                                        }}
                                        name="q1"
                                    />
                                }
                                label="Quarter One"
                            />
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={quarters.q2}
                                        onChange={(event) => {
                                            handleCheckboxChange(event, ["may", "jun", "jul", "aug"])
                                        }}
                                        name="q2"
                                    />
                                }
                                label="Quarter Two"
                            />
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={quarters.q3}
                                        onChange={(event) => {
                                            handleCheckboxChange(event, ["sep", "oct", "nov", "dec"])
                                        }}
                                        name="q3"
                                    />
                                }
                                label="Quarter Three"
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
