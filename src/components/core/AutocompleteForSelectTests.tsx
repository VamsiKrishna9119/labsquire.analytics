import { Autocomplete, TextField } from "@mui/material";
import { useEffect } from "react";

const AutocompleteForSelectTests = ({
  testsData,
  setSelectTests,
  onUpdateTests,
  placeholder,
  selectTests,
  params,
}: any) => {
  console.log(selectTests, "asdf");
  //   console.log(params, "asdf");

  const setDefaultCategories = () => {
    const category = selectTests?.map((item: any) => item);
    console.log(category, "category");
  };

  //   useEffect(() => {
  //     // setDefaultCategories();
  //   }, []);

  return (
    <div>
      <Autocomplete
        options={testsData}
        getOptionLabel={(option: any) => option.category}
        onChange={(event, newValue) => {
          //   setSelectTests(newValue);
          onUpdateTests(newValue);
        }}
        value={selectTests}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={placeholder}
            size="small"
            variant="outlined"
            InputProps={{
              ...params.InputProps,
              startAdornment: <>{params.InputProps.startAdornment}</>,
              style: {
                paddingRight: "10px",
                fontSize: "0.875rem",
                height: "30px",
              },
            }}
            InputLabelProps={{
              style: {
                fontSize: "0.875rem",
              },
            }}
          />
        )}
        style={{ minWidth: 300 }}
      />
    </div>
  );
};
export default AutocompleteForSelectTests;
