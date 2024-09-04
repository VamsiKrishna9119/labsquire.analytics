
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
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
      
  },
  {
    accessorFn: (row: any) => row.orderId,
    id: "orderId",
    header: () => <span>Order ID</span>,
    footer: (props: any) => props.column.id,
    width: "150px",
    minWidth: "150px",
    maxWidth: "150px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.facilityName,
    id: "facilityName",
    header: () => <span>Facility Name</span>,
    footer: (props: any) => props.column.id,
    width: "250px",
    minWidth: "250px",
    maxWidth: "250px",
    cell: (info: any) => {
      const value = info.getValue();
      return <span>{value != null ? value : '--'}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.labName,
    id: "labName",
    header: () => <span>Lab Name</span>,
    footer: (props: any) => props.column.id,
    width: "120px",
    minWidth: "120px",
    maxWidth: "120px",
    cell: (info: any) => {
      const value = info.getValue();
      return <span>{value != null ? value : '--'}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.salesRepName,
    id: "salesRepName",
    header: () => <span>Sales Rep Name</span>,
    footer: (props: any) => props.column.id,
    width: "180px",
    minWidth: "180px",
    maxWidth: "180px",
    cell: (info: any) => {
      const value = info.getValue();
      return <span>{value != null ? value : '--'}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.kitItems.kitItemName,
    id: "kitItemName",
    header: () => <span>Kit item Name</span>,
    footer: (props: any) => props.column.id,
    width: "250px",
    minWidth: "250px",
    maxWidth: "250px",
    cell: (info: any) => {
      const value = info.getValue();
      return <span>{value != null ? value : '--'}</span>;
    },
  },
];

export const remainingColumns=[
  {
    accessorFn: (row: any) => row.kitItemQty,
    id: "kitItemQty",
    header: () => <span>Kit Quantitiy</span>,
    footer: (props: any) => props.column.id,
    width: "100px",
    minWidth: "100px",
    maxWidth: "100px",
    cell: (info: any) => {
    const value = info.getValue();
    return <span>{value != null ? value : '--'}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.approvedDate,
    id: "approvedDate",
    header: () => <span>Approved Date</span>,
    footer: (props: any) => props.column.id,
    width: "100px",
    minWidth: "100px",
    maxWidth: "100px",
    cell: (info: any) => {
      return (
        <span>
          {info.getValue() ? dayjs(info.getValue()).format("MM-DD-YYYY") : "--"}
        </span>
      );
    },
  },
  {
    accessorFn: (row: any) => row.requestedDate,
    id: "requestedDate",
    header: () => <span>Requested Date</span>,
    footer: (props: any) => props.column.id,
    width: "100px",
    minWidth: "100px",
    maxWidth: "100px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.requestedBy,
    id: "requestedBy",
    header: () => <span>Requested By</span>,
    footer: (props: any) => props.column.id,
    width: "100px",
    minWidth: "100px",
    maxWidth: "100px",
    cell: (info: any) => {
      return <span>{info.getValue()}</span>;
    },
  },
];
