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
  console.log(selectTests);
  

  const setDefaultCategories = () => {
    const category = testsData?.find(
      (item: any) => item?.category_code == (params?.get("category"))
    );
    setSelectTests(category)
  };

    useEffect(() => {
      if(testsData?.length){
      setDefaultCategories();
      }
    }, [testsData]);

  return (
    <div>
      <Autocomplete
        options={testsData ? testsData : []}
        getOptionLabel={(option: any) => option.category}
        onChange={(event, newValue) => {
          onUpdateTests(newValue);
          setSelectTests(newValue);
        }}
        value={selectTests ? selectTests :null}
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
