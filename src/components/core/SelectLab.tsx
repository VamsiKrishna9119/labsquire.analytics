import { Autocomplete, TextField } from "@mui/material";

const SelectLab = ({ labConstants, setLabId, onUpdateLab, placeholder }: any) => {

    return (
        <Autocomplete
            options={labConstants}
            getOptionLabel={(option: any) => option.title}
            onChange={(event, newValue) => {
                setLabId(newValue);
                onUpdateLab(newValue);
            }}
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
                        }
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
}
export default SelectLab;