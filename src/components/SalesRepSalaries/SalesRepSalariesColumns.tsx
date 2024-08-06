import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { IconButton, InputAdornment, TextField, Tooltip } from "@mui/material";

export const salesRepSalariescolumnDef = ({
    handleClickOpen,
    handleCose,
    open,
    setMonthData,
    monthData,
    setId,
    id,
    updateTargets,
    setFocusedField,
    focusedField,
    setMonthsArray,
    monthsArray
}: any) => {

    const calculateTotals = (data: any) => {

        let total_h = 0;
        let total_s = 0;

        ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].forEach(month => {
            total_h += data[`${month}_h`] || 0;
            total_s += data[`${month}_s`] || 0;
        });

        return { total_h, total_s };
    };

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setMonthData((prev: any) => {
            const updatedData = {
                ...prev,
                [name]: +value,
            };

            const totals = calculateTotals(updatedData);

            return {
                ...updatedData,
                ...totals,
            };
        });
    };

    const handleFocus = (name: string) => {
        setFocusedField(name);
    };

    const isFirstEditableField = (name: string) => {
        return focusedField === '' || focusedField === name;
    };


    return [
        {
            accessorFn: (row: any) => row.serial, id: "id",
            header: () => <span>S.No</span>,
            footer: (props: any) => props.column.id,
            width: "100px",
            minWidth: "100px",
            maxWidth: "100px"
        },
        {
            accessorFn: (row: any) => row.sales_rep_name,
            id: "sales_rep_name",
            header: () => <span style={{ whiteSpace: "nowrap" }}>NAME</span>,
            footer: (props: any) => props.column.id,
            width: "200px",
            maxWidth: "200px",
            minWidth: "200px",
            cell: (info: any) =>
                <span style={{ cursor: "pointer" }}>{info.row.original.sales_rep_name}</span>
        },
        ...[...monthsArray, "total"].map(month => ({
            id: month,
            header: (props: any) => <span style={{ whiteSpace: "nowrap" }}>{month.toUpperCase()}</span>,
            columns: [
                {
                    accessorFn: (row: any) => row[`${month}_h`],
                    id: `${month}_h`,
                    header: () => <span style={{ whiteSpace: "nowrap" }}>HOURS (hr)</span>,
                    footer: (props: any) => props.column.id,
                    width: "80px",
                    maxWidth: "80px",
                    minWidth: "80px",
                    cell: (info: any) => (
                        <>
                            {open && id === info.row.original.id ? (
                                <TextField
                                    variant='outlined'
                                    size='small'
                                    sx={{
                                        "& .MuiInputBase-root": {
                                            height: "27px",
                                            fontSize: "12px",
                                            paddingRight: "15px !important",
                                            padding: "0.5px",
                                            backgroundColor: "#ffffff",
                                            borderRadius: "4px",
                                            overflow: "hidden",
                                            border: "1px solid rgba(0, 0, 0, 0.23)"
                                        }
                                    }}
                                    onFocus={() => handleFocus(`${month}_h`)}
                                    autoFocus={isFirstEditableField(`${month}_h`)}
                                    disabled={`${month}_h` == "total_h"}
                                    name={`${month}_h`}
                                    value={monthData[`${month}_h`] || 0}
                                    onChange={handleChange}
                                    InputProps={{
                                        endAdornment: <InputAdornment position='end'>hr</InputAdornment>,
                                    }}
                                />
                            ) : (
                                <span style={{ cursor: "pointer" }}>{info.row.original[`${month}_h`]} hr</span>
                            )}
                        </>
                    )
                },
                {
                    accessorFn: (row: any) => row[`${month}_s`],
                    id: `${month}_s`,
                    header: () => <span style={{ whiteSpace: "nowrap" }}>AMOUNT ($)</span>,
                    footer: (props: any) => props.column.id,
                    width: "110px",
                    maxWidth: "110px",
                    minWidth: "110px",
                    cell: (info: any) => (
                        <>
                            {open && id === info.row.original.id ? (
                                <TextField
                                    variant='outlined'
                                    size='small'
                                    sx={{
                                        "& .MuiInputBase-root": {
                                            height: "27px",
                                            fontSize: "12px",
                                            paddingRight: "15px !important",
                                            padding: "0.5px",
                                            backgroundColor: "#ffffff",
                                            borderRadius: "4px",
                                            overflow: "hidden",
                                            border: "1px solid rgba(0, 0, 0, 0.23)"
                                        }
                                    }}
                                    onFocus={() => handleFocus(`${month}_s`)}
                                    autoFocus={isFirstEditableField(`${month}_s`)}
                                    disabled={`${month}_s` == "total_s"}
                                    name={`${month}_s`}
                                    value={monthData[`${month}_s`] || 0}
                                    onChange={handleChange}
                                    InputProps={{
                                        startAdornment: <InputAdornment position="start">$</InputAdornment>,
                                    }}
                                />
                            ) : (
                                <span style={{ cursor: "pointer" }}>${info.row.original[`${month}_s`]}</span>
                            )}
                        </>
                    )
                }
            ]
        })),
        {
            accessorFn: (row: any) => row,
            id: "action",
            header: () => <span style={{ whiteSpace: "nowrap" }}>ACTIONS</span>,
            footer: (props: any) => props.column.id,
            width: "220px",
            maxWidth: "220px",
            minWidth: "220px",
            cell: (info: any) => (
                <div style={{ display: "flex", flexDirection: "row", alignItems: "center", cursor: "pointer", gap: "0.5rem" }}>
                    {open && id === info.row.original.id ? (
                        <>
                            <Tooltip title={"Save"}>
                                <IconButton
                                    sx={{ padding: "2px" }}
                                    onClick={() => {
                                        updateTargets(info.row.original.id)
                                    }}
                                >
                                    <SaveIcon color="success" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title={"Cancel"}>
                                <IconButton
                                    onClick={() => {
                                        handleCose();
                                        setMonthData(null);
                                        setId(null);
                                    }}
                                    sx={{ padding: "2px" }}
                                >
                                    <CloseIcon color="error" />
                                </IconButton>
                            </Tooltip>
                        </>
                    ) : (
                        <button
                            className="editButton"
                            onClick={() => {
                                handleClickOpen();
                                setMonthData(info.row.original);
                                setId(info.row.original.id)
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24">
                                <path d="M0 0h24v24H0z" fill="none" />
                                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="#fff" />
                            </svg>
                            Edit
                        </button>
                    )}
                </div>
            )
        }
    ];
}
