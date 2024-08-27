import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { IconButton, InputAdornment, TextField, Tooltip } from "@mui/material";

export const ArDashboardColumns = ({
  handleClickOpen,
  handleClose,
  open,
  setMonthData,
  monthData,
  setId,
  id,
  updateTargets,
  setFocusedField,
  focusedField,
  setMonthsArray,
  yearOptions,
  updateTargetAmount,
}: any) => {
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    // console.log(name, value, "nameValue");

    setMonthData((prev: any, index: number) => {
      const updatedData = {
        ...prev,
        [name]: +value,
      };
      return {
        ...updatedData,
      };
    });
  };

  const handleFocus = (name: string) => {
    setFocusedField(name);
  };

  const isFirstEditableField = (name: string) => {
    return focusedField === "" || focusedField === name;
  };

  return [
    {
      accessorFn: (row: any) => row.serial,
      id: "id",
      header: () => <span>S.No</span>,
      footer: (props: any) => props.column.id,
      width: "100px",
      maxWidth: "100px",
    },
    {
      accessorFn: (row: any) => row.insurance_payor_name,
      id: "insurance_payor_name",
      header: () => (
        <span style={{ whiteSpace: "nowrap" }}>Insurance Payor Name</span>
      ),
      footer: (props: any) => props.column.id,
      width: "200px",
      maxWidth: "200px",

      cell: (info: any) => (
        <span style={{ cursor: "pointer" }}>
          {info.row.original.insurance_payor_name}
        </span>
      ),
    },
    ...[...yearOptions].map((month) => ({
      id: month,
      header: (props: any) => (
        <span style={{ whiteSpace: "nowrap" }}>{month.toUpperCase()}</span>
      ),
      columns: [
        {
          accessorFn: (row: any) => row?.cleared_amount,
          id: `cleared_amount`,
          header: () => (
            <span style={{ whiteSpace: "nowrap" }}>Cleared Amount($)</span>
          ),
          footer: (props: any) => props.column.id,
          width: "80px",
          maxWidth: "80px",
          minWidth: "80px",
          cell: (info: any) => (
            <>
              <span style={{ cursor: "pointer" }}>
                {info.row.original?.cleared_amount}
              </span>
            </>
          ),
        },
        {
          accessorFn: (row: any) => row?.targets?.target_amount,
          id: `target_amount`,
          header: () => (
            <span style={{ whiteSpace: "nowrap" }}>Target Amount($)</span>
          ),
          footer: (props: any) => props.column.id,
          width: "110px",
          maxWidth: "110px",
          minWidth: "110px",
          cell: (info: any) => (
            <>
              {open && id === info.row?.original?.insurance_id ? (
                <TextField
                  variant="outlined"
                  size="small"
                  sx={{
                    "& .MuiInputBase-root": {
                      height: "26px",
                      fontSize: "12px",
                      padding: "0.5px 15px",
                      backgroundColor: "#ffffff",
                      borderRadius: "4px",
                      overflow: "hidden",
                      border: "none",
                    },
                  }}
                  onFocus={() => handleFocus(`${month}_s`)}
                  autoFocus={isFirstEditableField(`${month}_s`)}
                  // disabled={`${month}_s` == "total_s"}
                  name={`${month}_s`}
                  value={monthData[`${month}_s`] || 0}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        sx={{
                          fontSize: "14px!important",
                          "& .MuiTypography-root ": {
                            fontSize: "14px!important",
                          },
                        }}
                        position="start"
                      >
                        $
                      </InputAdornment>
                    ),
                  }}
                />
              ) : (
                <span style={{ cursor: "pointer" }}>
                  $
                  {
                    info.row?.original?.targets?.find(
                      (item: any) => item["month"] == month
                    )?.target_amount
                  }
                </span>
              )}
            </>
          ),
        },
      ],
    })),
  ];
};
