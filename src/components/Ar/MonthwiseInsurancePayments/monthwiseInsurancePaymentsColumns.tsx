import formatMoney from "@/lib/Pipes/moneyFormat";

export const monthwiseInsurancePaymentsColumns = [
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
    accessorFn: (row: any) => row.accession_id,
    id: "accession_id",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Accession ID</span>,
    footer: (props: any) => props.column.id,
    width: "220px",
    maxWidth: "220px",
    minWidth: "220px",
    cell: (info: any) => {
      return <span style={{ cursor: "pointer" }}>{info.getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.encounter_id,
    id: "encounter_id",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Encounter ID</span>,
    footer: (props: any) => props.column.id,
    width: "220px",
    maxWidth: "220px",
    minWidth: "220px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.payment_method,
    id: "payment_method",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Payment Method</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.payment_amount,
    id: "payment_amount",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Payment Count</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.payment_date,
    id: "payment_date",
    header: () => <span style={{ whiteSpace: "nowrap" }}>Payment Date</span>,
    footer: (props: any) => props.column.id,
    width: "200px",
    maxWidth: "200px",
    minWidth: "200px",
    cell: ({ getValue }: any) => {
      return <span>{getValue()}</span>;
    },
  },
  {
    accessorFn: (row: any) => row.cpt_code_desc,
    id: "cpt_code_desc",
    header: () => (
      <span style={{ whiteSpace: "nowrap" }}>CPT Code Description</span>
    ),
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

// {
//     accessorFn: (row: any) => row.line_items,
//     header: () => <span style={{ whiteSpace: "nowrap" }}>Line Items</span>,
//     id: "volume",
//     width: "800px",

//     columns: [
//       {
//         accessorFn: (row: any) => row?.,
//         header: () => <span>Submission Date</span>,
//         id: "group_contract_submission_date",
//         cell: (info: any) => {
//           const value = info.getValue();
//           return <span className="eachCell">{"--"}</span>;
//         },
//         width: "220px",
//       },
//       {
//         accessorFn: (row: any) => row.group_contract_effective_date,
//         header: () => <span>Effective Date</span>,
//         id: "group_contract_effective_date",
//         cell: (info: any) => {
//           return <span className="eachCell">{"--"}</span>;
//         },
//         width: "220px",
//       },
//       {
//         accessorFn: (row: any) => row.group_contract_termination_date,
//         header: () => <span>Termination Date</span>,
//         id: "group_contract_termination_date",
//         cell: (info: any) => {
//           return <span className="eachCell">{""}</span>;
//         },
//         width: "220px",
//         disableSorting: true,
//       },
//     ],
//   },
