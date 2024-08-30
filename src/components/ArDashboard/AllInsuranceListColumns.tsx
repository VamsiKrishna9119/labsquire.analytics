import { caseTypesData } from "@/lib/constants";
import { formatMonthYear } from "@/lib/helpers/apiHelpers";
import formatMoney from "@/lib/Pipes/moneyFormat";

export const CaseTypeColumns = () => {
  return [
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
      accessorFn: (row: any) => row.insurance_payer_name,
      id: "case_type_name",
      header: () => (
        <span style={{ whiteSpace: "nowrap" }}>Insurance Payor Name</span>
      ),
      footer: (props: any) => props.column.id,
      width: "220px",
      maxWidth: "220px",
      minWidth: "220px",
      cell: (info: any) => {
        return <span style={{ cursor: "pointer" }}>{info.getValue()}</span>;
      },
    },
  ];
};

const MonthWiseCaseTypesBilledStatsAdditionalColumns = ({
  headerCaseTypes,
  data,
}: any) => {
  let addtionalcolumns = headerCaseTypes?.map((item: any) => ({
    accessorFn: (row: any) => row[item],
    id: item,
    header: () => {
      return <span style={{ whiteSpace: "nowrap" }}>{item}</span>;
    },
    footer: (props: any) => props.column.id,
    width: "80px",
    maxWidth: "220px",
    minWidth: "220px",
    sortDescFirst: false,
    enableSorting: false,
    sortingFn: (rowA: any, rowB: any, columnId: any) => {
      const rowDataA = rowA.original[columnId] || [0, 0];
      const rowDataB = rowB.original[columnId] || [0, 0];

      const valueA = rowDataA[0] || 0;
      const valueB = rowDataB[0] || 0;

      return valueA - valueB;
    },
    columns: [
      {
        accessorFn: (row: any) => (row[item] || [0, 0])[0] || 0,
        header: () => <span style={{ whiteSpace: "nowrap" }}>Claim Count</span>,
        id: `${item}_cases`,
        width: "300px",
        maxWidth: "300px",
        minWidth: "300px",
        sortDescFirst: false,
        cell: (info: any) => {
          let claimCount = info?.row?.original?.month_wise[0]?.case_type_wise;
          let claim = claimCount?.map((item: any) => item);
          console.log(claim, "cased info");

          return <span>{claim ? claim[0]?.claim_count : 0}</span>;
        },
      },
      {
        accessorFn: (row: any) => (row[item] || [0, 0])[1] || 0,
        header: () => (
          <span style={{ whiteSpace: "nowrap" }}>Cleared Amount</span>
        ),
        id: `${item}_billed`,
        width: "300px",
        maxWidth: "300px",
        minWidth: "300px",
        sortDescFirst: false,
        cell: (info: any) => {
          return (
            <span>
              {formatMoney(
                info.row.original?.month_wise?.case_type_wise?.cleared_amount
              )}
            </span>
          );
        },
      },
      {
        accessorFn: (row: any) => (row[item] || [0, 0])[1] || 0,
        header: () => (
          <span style={{ whiteSpace: "nowrap" }}>Target Amount</span>
        ),
        id: `${item}_billed`,
        width: "300px",
        maxWidth: "300px",
        minWidth: "300px",
        sortDescFirst: false,
        cell: (info: any) => {
          return (
            <span>
              {formatMoney(
                info.row.original?.month_wise?.case_type_wise?.expected_amount
              )}
            </span>
          );
        },
      },
    ],
  }));
  return addtionalcolumns;
};

export const AllInsuranceListColumns = ({ headerCaseTypes, data }: any) => {
  return [
    ...CaseTypeColumns(),
    ...MonthWiseCaseTypesBilledStatsAdditionalColumns({
      headerCaseTypes,
      data,
    }),
  ];
};
