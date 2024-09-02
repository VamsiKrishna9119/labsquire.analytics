export const monthwiseCaseTypesColumns = [
  {
    accessorFn: (row: any) => row.serial,
    id: "id",
    enableSorting: false,
    header: () => <span>S.No</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
  },

  {
    accessorFn: (row: any) => row.case_type_name,
    id: "case_type_name",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Case Type Name</span>,
    footer: (props: any) => props.column.id,
    width: "220px",
    maxWidth: "220px",
    minWidth: "220px",
    cell: (info: any) => {
      return (
        <span style={{ cursor: "pointer" }}>
          {info.row?.original?.case_type_name}
        </span>
      );
    },
  },
  {
    accessorFn: (row: any) => row.billed_count,
    id: "billed_count",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Billed Count</span>,
    footer: (props: any) => props.column.id,
    width: "220px",
    maxWidth: "220px",
    minWidth: "220px",
    cell: (info: any) => {
      console.log(
        info.row?.original?.case_type_wise?.map(
          (item: any) => item?.billed_count
        )
      );

      return <span> {info.row?.original?.billed_count}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.billed_amount,
    id: "billed_amount",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Billed Amount</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: (info: any) => {
      console.log(info, "info");
      return <span>{info.row?.original?.billed_amount}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.payments_count,
    id: "payments_count",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Payment Count</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()?.toLocaleString()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.payments_amount,
    id: "payments_amount",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Payment Amount</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()?.toLocaleString()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.target_amount,
    id: "target_amount",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Target Amount</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()?.toLocaleString()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.pending_amount,
    id: "pending_amount",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Pending Amount</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()?.toLocaleString()}</span>;
    },
  },
];
