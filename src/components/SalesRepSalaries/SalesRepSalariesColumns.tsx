export const salesRepSalariescolumnDef = ({ handleClickOpen, handleCose, open, setMonthData, monthData }: any) => {

    return [
        {
            accessorFn: (row: any) => row.serial, id: "id",
            header: () => <span>S.No</span>,
            footer: (props: any) => props.column.id,
            width: "60px",
            minWidth: "60px",
            maxWidth: "60px"
        },
        {
            accessorFn: (row: any) => row.sales_rep_name,
            id: "sales_rep_name",
            header: () => <span style={{ whiteSpace: "nowrap" }}>NAME</span>,
            footer: (props: any) => props.column.id,
            width: "220px",
            maxWidth: "220px",
            minWidth: "220px",
            cell: (info: any) =>
                <span style={{ cursor: "pointer" }}>{info.row.original.sales_rep_name}</span>
        },
        ...["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].map(month => ({
            id: month,
            header: (props: any) => <span style={{ whiteSpace: "nowrap" }}>{month.toUpperCase()}</span>,
            columns: [
                {
                    accessorFn: (row: any) => row[`${month}_h`],
                    id: `${month}_h`,
                    header: () => <span style={{ whiteSpace: "nowrap" }}>HOURS</span>,
                    footer: (props: any) => props.column.id,
                    width: "110px",
                    maxWidth: "110px",
                    minWidth: "110px",
                    cell: (info: any) => <span style={{ cursor: "pointer" }}>{info.row.original[`${month}_h`]}</span>
                },
                {
                    accessorFn: (row: any) => row[`${month}_s`],
                    id: `${month}_s`,
                    header: () => <span style={{ whiteSpace: "nowrap" }}>AMOUNT</span>,
                    footer: (props: any) => props.column.id,
                    width: "110px",
                    maxWidth: "110px",
                    minWidth: "110px",
                    cell: (info: any) => <span style={{ cursor: "pointer" }}>{info.row.original[`${month}_s`]}</span>
                }
            ]
        })),
        {
            accessorFn: (row: any) => row.salary_amount,
            id: "rowTotal",
            header: () => <span style={{ whiteSpace: "nowrap" }}>TOTAL</span>,
            footer: (props: any) => props.column.id,
            width: "220px",
            maxWidth: "220px",
            minWidth: "220px",
            cell: (info: any) =>
                <span style={{ cursor: "pointer" }}>{info.row.original.salary_amount}</span>
        },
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
                    <button className="editButton">
                        <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="#fff" />
                        </svg>
                        Edit
                    </button>
                </div>
            )
        }
    ];
}
