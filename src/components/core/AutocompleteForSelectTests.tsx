import { Autocomplete, TextField } from "@mui/material";

const AutocompleteForSelectTests = ({ testsData, setSelectTests, onUpdateTests }: any) => {
    return (
        <div>
            <Autocomplete
                options={testsData}
                getOptionLabel={(option: any) => option.category}
                onChange={(event, newValue) => {
                    setSelectTests(newValue);
                    onUpdateTests(newValue);
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder="Select Category"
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
        </div>
    );
}
export default AutocompleteForSelectTests;
