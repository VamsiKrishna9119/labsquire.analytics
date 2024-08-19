import dayjs from "dayjs";

export const testKitCoulumns = [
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
    accessorFn: (row: any) => row.labKit_orderId,
    id: "labKit_orderId",
    enableSorting: false,
    header: () => <span>Order ID</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.facility_name,
    id: "facility_name",
    enableSorting: false,
    header: () => <span>Facility Name</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.lab_name,
    id: "lab_name",
    enableSorting: false,
    header: () => <span>Lab Name</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.sales_rep_name,
    id: "sales_rep_name",
    enableSorting: false,
    header: () => <span>Sales Rep Name</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.kit_item_name,
    id: "kit_item_name",
    enableSorting: false,
    header: () => <span>Kit item Name</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.labKit_status,
    id: "labKit_status",
    enableSorting: false,
    header: () => <span>Kit Status</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.labKit_approved_date,
    id: "labKit_approved_date",
    enableSorting: false,
    header: () => <span>Approved Date</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return (
        <span>
          {info.getValue() ? dayjs(info.getValue()).format("MM-DD-YYYY") : null}
        </span>
      );
    },
  },
  {
    accessorFn: (row: any) => row.labKit_kit_item_qty,
    id: "labKit_kit_item_qty",
    enableSorting: false,
    header: () => <span>Kit Quantitiy</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },

  {
    accessorFn: (row: any) => row.labKit_requested_date,
    id: "labKit_requested_date",
    enableSorting: false,
    header: () => <span>Requested Date</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
];
