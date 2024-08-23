// import formatMoney from "@/lib/Pipes/moneyFormat";

// export const arDashboardColumns = [
//   {
//     accessorFn: (row: any) => row.targets,
//     header: () => <span style={{ whiteSpace: "nowrap" }}>Target Months</span>,
//     id: "volume",
//     width: "800px",

//     columns: [
//       {
//         accessorFn: (row: any) => row.serial,
//         id: "id",
//         enableSorting: false,
//         header: () => <span>S.No</span>,
//         footer: (props: any) => props.column.id,
//         width: "60px",
//         minWidth: "60px",
//         maxWidth: "60px",
//         cell: ({ row, table }: any) =>
//           (table
//             .getSortedRowModel()
//             ?.flatRows?.findIndex((flatRow: any) => flatRow.id === row.id) ||
//             0) + 1,
//       },
//       {
//         accessorFn: (row: any) => row.insurance_payor_name,
//         id: "insurance_payor_name",
//         header: () => (
//           <span style={{ whiteSpace: "nowrap" }}>Insurance Payor Name</span>
//         ),
//         footer: (props: any) => props.column.id,
//         width: "200px",
//         maxWidth: "200px",
//         minWidth: "200px",
//         cell: ({ getValue }: any) => {
//           return <span>{getValue()}</span>;
//         },
//       },
//       {
//         accessorFn: (row: any) => row.billed_amount,
//         id: "billed_amount",
//         header: () => (
//           <span style={{ whiteSpace: "nowrap" }}>Billed Amount</span>
//         ),
//         footer: (props: any) => props.column.id,
//         width: "200px",
//         maxWidth: "200px",
//         minWidth: "200px",
//         cell: ({ getValue }: any) => {
//           return <span>{formatMoney(getValue())}</span>;
//         },
//       },
//       {
//         accessorFn: (row: any) => row.expected_amount,
//         id: "expected_amount",
//         header: () => (
//           <span style={{ whiteSpace: "nowrap" }}>Expected Amount</span>
//         ),
//         footer: (props: any) => props.column.id,
//         width: "200px",
//         maxWidth: "200px",
//         minWidth: "200px",
//         cell: ({ getValue }: any) => {
//           return <span>{formatMoney(getValue())}</span>;
//         },
//       },
//       {
//         accessorFn: (row: any) => row.cleared_amount,
//         id: "cleared_amount",
//         header: () => (
//           <span style={{ whiteSpace: "nowrap" }}>Cleared Amount</span>
//         ),
//         footer: (props: any) => props.column.id,
//         width: "200px",
//         maxWidth: "200px",
//         minWidth: "200px",
//         cell: ({ getValue }: any) => {
//           return <span>{formatMoney(getValue())}</span>;
//         },
//       },
//       {
//         accessorFn: (row: any) => row.pending_amount,
//         id: "pending_amount",
//         header: () => (
//           <span style={{ whiteSpace: "nowrap" }}>Pending Amount</span>
//         ),
//         footer: (props: any) => props.column.id,
//         width: "200px",
//         maxWidth: "200px",
//         minWidth: "200px",
//         cell: ({ getValue }: any) => {
//           return <span>{formatMoney(getValue())}</span>;
//         },
//       },
//       {
//         accessorFn: (row: any) => row.target_amount,
//         id: "target_amount",
//         header: () => (
//           <span style={{ whiteSpace: "nowrap" }}>Target Amount</span>
//         ),
//         footer: (props: any) => props.column.id,
//         width: "200px",
//         maxWidth: "200px",
//         minWidth: "200px",
//         cell: ({ getValue }: any) => {
//           return <span>{formatMoney(getValue())}</span>;
//         },
//       },
//     ],
//   },
// ];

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
  console.log(monthData, "editMonthData");

  const calculateTotals = (data: any) => {
    let total_h = 0;
    let total_s = 0;

    [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec",
    ].forEach((month) => {
      total_h += data[`${month}_h`] || 0;
      total_s += data[`${month}_s`] || 0;
    });

    return { total_h, total_s };
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    console.log(name, value, "nameValue");

    setMonthData((prev: any, index: number) => {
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
              {/* {open && id === info.row.original.id ? (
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
                  onFocus={() => handleFocus(`${month}_h`)}
                  autoFocus={isFirstEditableField(`${month}_h`)}
                  disabled={`${month}_h` == "total_h"}
                  name={`${month}_h`}
                  value={monthData[`${month}_h`] || 0}
                  onChange={handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment
                        sx={{
                          "& .MuiTypography-root ": {
                            fontSize: "14px!important",
                          },
                        }}
                        position="end"
                      >
                        hr
                      </InputAdornment>
                    ),
                  }}
                />
              ) : ( */}
              <span style={{ cursor: "pointer" }}>
                {info.row.original?.cleared_amount}
              </span>
              {/* )} */}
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
                  ${info.row.original?.targets[0]?.target_amount}
                </span>
              )}
            </>
          ),
        },
      ],
    })),
    {
      accessorFn: (row: any) => row,
      id: "actions",
      header: () => <span style={{ whiteSpace: "nowrap" }}>ACTIONS</span>,
      footer: (props: any) => props.column.id,
      width: "90px",
      maxWidth: "90px",
      minWidth: "90px",
      cell: (info: any) => (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            cursor: "pointer",
            gap: "0.5rem",
          }}
        >
          {open && id === info.row.original.insurance_id ? (
            <>
              <Tooltip title={"Save"}>
                <IconButton
                  sx={{ padding: "2px" }}
                  onClick={() => {
                    updateTargetAmount(info.row.original.targets);
                  }}
                >
                  <SaveIcon color="success" />
                </IconButton>
              </Tooltip>
              <Tooltip title={"Cancel"}>
                <IconButton
                  onClick={() => {
                    handleClose();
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
                setId(info.row.original.insurance_id);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 0 24 24"
                width="24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
                  fill="#fff"
                />
              </svg>
              Edit
            </button>
          )}
        </div>
      ),
    },
  ];
};
