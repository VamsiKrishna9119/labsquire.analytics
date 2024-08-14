import { Span } from "next/dist/trace";

export const testKitCoulumns = [
  {
    accessorFn: (row: any) => row.serial,
    header: () => {
      "test kits";
    },
    id: "id",
    enableSorting: false,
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
];
