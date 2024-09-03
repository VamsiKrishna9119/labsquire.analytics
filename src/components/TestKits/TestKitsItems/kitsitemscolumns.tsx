export const kitsitemscolumns=[
    {
        accessorFn: (row: any) => row.lab_kit_items_id,
        id: "lab_kit_items_id",
        header: () => <span>Kit Items ID</span>,
        footer: (props: any) => props.column.id,
        width: "60px",
        minWidth: "60px",
        maxWidth: "60px",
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
        width: "300px",
        minWidth: "300px",
        maxWidth: "300px",
        cell: (info: any) => {
          return <span>{info.getValue()}</span>;
        },
      },       
]