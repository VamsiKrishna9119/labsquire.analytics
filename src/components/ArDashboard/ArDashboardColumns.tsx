import formatMoney from "@/lib/Pipes/moneyFormat";

export const arDashboardColumns = [
  {
    accessorFn: (row: any) => row.serial,
    id: "id",
    enableSorting: false,
    header: () => <span>S.No</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: ({ row, table }: any) =>
      (table
        .getSortedRowModel()
        ?.flatRows?.findIndex((flatRow: any) => flatRow.id === row.id) || 0) +
      1,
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
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()}</span>;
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
    cell: ({ getValue }: any) => {
      return <span>{formatMoney(getValue())}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.expected_amount,
    id: "expected_amount",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Expected Amount</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{formatMoney(getValue())}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.cleared_amount,
    id: "cleared_amount",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Cleared Amount</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{formatMoney(getValue())}</span>;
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
      return <span>{formatMoney(getValue())}</span>;
    },
  },
];
