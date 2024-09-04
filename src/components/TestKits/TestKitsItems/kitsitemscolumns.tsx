export const kitsitemscolumns=[
    {
        accessorFn: (row: any) => row.lab_kit_items_id,
        id: "lab_kit_items_id",
        header: () => <span>Kit Items ID</span>,
        footer: (props: any) => props.column.id,
        width: "90px",
        minWidth: "90px",
        maxWidth: "90px",
        cell: (info: any) => {
          return <span>{info.getValue()}</span>;
        },
      },
      {
        accessorFn: (row: any) => row.lab_kit_items_name,
        id: "lab_kit_items_name",
        // enableSorting: false,
        header: () => <span>Kit Items Name</span>,
        footer: (props: any) => props.column.id,
        width: "350px",
        minWidth: "350px",
        maxWidth: "350px",
        cell: (info: any) => {
          return <span>{info.getValue()}</span>;
        },
      },       
]