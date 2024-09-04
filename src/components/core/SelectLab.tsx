import { labConstants } from "@/lib/constants/filterOptions";
import { Autocomplete, TextField } from "@mui/material";
import { useEffect } from "react";

const SelectLab = ({
  setLabId,
  onUpdateLab,
  placeholder,
  labId,
  params,
}: any) => {
  const setDefalutLab = () => {
    const lab = labConstants?.find(
      (item: any) => item?.id == (params?.get("lab_id") as string)
    );
    setLabId(lab);
    // onUpdateLab(lab);
  };
  useEffect(() => {
    setDefalutLab();
  }, []);
  return (
    <Autocomplete
      options={labConstants}
      getOptionLabel={(option: any) => option.title}
      onChange={(event, newValue) => {
        onUpdateLab(newValue);
      }}
      value={labId ? labId : null}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          size="small"
          variant="outlined"
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <>
                {params.InputProps.startAdornment}
                {/* Icon or padding can be added here to match the calendar icon styling */}
              </>
            ),
            style: {
              paddingRight: "10px",
              fontSize: "0.875rem",
              height: "30px", // Match the height of the date picker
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
  );
};
export default SelectLab;
