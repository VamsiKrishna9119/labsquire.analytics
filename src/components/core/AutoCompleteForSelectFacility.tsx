import { Autocomplete, TextField } from "@mui/material";
import { useEffect } from "react";

const AutocompleteForSelectFacility = ({
  facilitiesData,
  setSelectFacility,
  onUpdateFacility,
  placeholder,
  selectFacility,
  params,
}: any) => {

  const setDefaultFacility = () => {
    const facility = facilitiesData?.find(
      (item: any) => item?._id == (params?.get("hospital_id"))
    );
    setSelectFacility(facility)
  };

    useEffect(() => {
      if(facilitiesData?.length){
      setDefaultFacility();
      }
    }, [facilitiesData]);

  return (
    <div>
      <Autocomplete
        options={facilitiesData ? facilitiesData : []}
        getOptionLabel={(option: any) => option.name}
        onChange={(event, newValue) => {
          onUpdateFacility(newValue);
          setSelectFacility(newValue);
        }}
        value={selectFacility ? selectFacility :null}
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
export default AutocompleteForSelectFacility;
