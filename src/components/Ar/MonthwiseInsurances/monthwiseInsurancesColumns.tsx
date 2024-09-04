import formatMoney from "@/lib/Pipes/moneyFormat";

export const monthwiseInsurancesColumns = ({ headerMonths }: any) => {
  return [
    {
      accessorFn: (row: any) => row.serial,
      id: "id",
      header: () => <span>S.No</span>,
      footer: (props: any) => props.column.id,
      width: "100px",
      maxWidth: "100px",
    },
    {
      accessorFn: (row: any) => row.insurance_payer_name,
      id: "insurance_payer_name",
      header: () => <span style={{ whiteSpace: "nowrap" }}></span>,
      footer: (props: any) => props.column.id,
      width: "200px",
      maxWidth: "200px",
      cell: (info: any) => (
        <span style={{ cursor: "pointer" }}>{info.getValue()}</span>
      ),
    },
    ...headerMonths.map((month: any) => ({
      id: "month_year",
      header: (props: any) => (
        <span style={{ whiteSpace: "nowrap" }}>{`${month}`}</span>
      ),
      columns: [
        {
          accessorFn: (row: any) => row.billed_count,
          id: "billed_count",
          header: () => (
            <span style={{ whiteSpace: "nowrap" }}>Billed Count</span>
          ),
          footer: (props: any) => props.column.id,
          width: "220px",
          maxWidth: "220px",
          minWidth: "220px",
          cell: ({ getValue }: any) => {
            return <span>{formatMoney(getValue())}</span>;
          },
        },
        {
          accessorFn: (row: any) => row.billed_amount,
          id: "billed_amount",
          header: () => (
            <span style={{ whiteSpace: "nowrap" }}>Billed Amount</span>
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
          accessorFn: (row: any) => row.payments_count,
          id: "payments_count",
          header: () => (
            <span style={{ whiteSpace: "nowrap" }}>Payment Count</span>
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
          accessorFn: (row: any) => row.payments_amount,
          id: "payments_amount",
          header: () => (
            <span style={{ whiteSpace: "nowrap" }}>Payment Amount</span>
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
          accessorFn: (row: any) => row.target_amount,
          id: "target_amount",
          header: () => (
            <span style={{ whiteSpace: "nowrap" }}>Target Amount</span>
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
          header: () => (
            <span style={{ whiteSpace: "nowrap" }}>Pending Amount</span>
          ),
          footer: (props: any) => props.column.id,
          width: "200px",
          maxWidth: "200px",
          minWidth: "200px",
          cell: ({ getValue }: any) => {
            return <span>{formatMoney(getValue())}</span>;
          },
        },
      ],
    })),
  ];
};
