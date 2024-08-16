import { Autocomplete, TextField } from "@mui/material";

const AutocompleteForSelectTests = ({ testsData, setSelectTests, onUpdateTests, placeholder }: any) => {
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
                        placeholder={placeholder}
                        size="small"
                        variant="outlined"
                        InputProps={{
                            ...params.InputProps,
                            startAdornment: (
                                <>
                                    {params.InputProps.startAdornment}
                                </>
                            ),
                            style: {
                                paddingRight: "10px",
                                fontSize: "0.875rem",
                                height: "30px",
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
