import { salariesYearOptions } from "@/lib/constants/filterOptions";
import { Autocomplete, TextField } from "@mui/material";
import { useEffect } from "react";

const YearAutocompleteFilter = ({
  onChangeData,
  getData,
  defaultYearValue,
  setDefaultYearValue,
  searchParams,
}: any) => {
  useEffect(() => {
    if (searchParams?.year) {
      setDefaultYearValue({
        label: searchParams?.year,
        value: searchParams?.year,
      });
    } else {
      setDefaultYearValue({
        label: "2024",
        value: "2024",
      });
    }
  }, [searchParams?.year]);

  return (
    <div>
      <Autocomplete
        value={defaultYearValue ? defaultYearValue : null}
        options={salariesYearOptions?.length ? salariesYearOptions : []}
        getOptionLabel={(option: any) =>
          typeof option === "string" ? option : option.label
        }
        getOptionKey={(option: any) => option.label}
        onChange={(_: any, newValue: any) => {
          if (newValue?.label) {
            setDefaultYearValue(newValue);
            getData({
              year: newValue?.value,
              search: searchParams?.search ? searchParams?.search : "",
              order_by: searchParams?.order_by ? searchParams?.order_by : "",
              order_type: searchParams?.order_type
                ? searchParams?.order_type
                : "",
            });
          } else {
            setDefaultYearValue("");
            getData({
              year: "",
              search: searchParams?.search ? searchParams?.search : "",
              order_by: searchParams?.order_by ? searchParams?.order_by : "",
              order_type: searchParams?.order_type
                ? searchParams?.order_type
                : "",
            });
          }
        }}
        sx={{
          "& .MuiInputBase-root": {
            padding: "2.5px !Important",
            fontSize: "clamp(12px, 0.72vw, 14px) !important",
            width: "190px",
            height: "35px",
          },
          "& .MuiInputBase-input": {
            paddingRight: "2rem !important",
          },
        }}
        renderInput={(params) => (
          <TextField {...params} placeholder="Select Year" size="small" />
        )}
      />
    </div>
  );
};
export default YearAutocompleteFilter;
