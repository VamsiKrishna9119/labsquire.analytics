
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
    accessorFn: (row: any) => row.orderId,
    id: "orderId",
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
    accessorFn: (row: any) => row.facilityName,
    id: "facilityName",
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
    accessorFn: (row: any) => row.labName,
    id: "labName",
    // enableSorting: false,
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
    accessorFn: (row: any) => row.salesRepName,
    id: "salesRepName",
    // enableSorting: false,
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
    accessorFn: (row: any) => row.kitItemName,
    id: "kitItemName",
    // enableSorting: false,
    header: () => <span>Kit item Name</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
];

export const remainingColumns=[
  {
    accessorFn: (row: any) => row.approvedDate,
    id: "approvedDate",
    // enableSorting: false,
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
    accessorFn: (row: any) => row.kitItemQty,
    id: "kitItemQty",
    // enableSorting: false,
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
    accessorFn: (row: any) => row.requestedDate,
    id: "requestedDate",
    // enableSorting: false,
    header: () => <span>Requested Date</span>,
    footer: (props: any) => props.column.id,
    width: "60px",
    minWidth: "60px",
    maxWidth: "60px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
]
