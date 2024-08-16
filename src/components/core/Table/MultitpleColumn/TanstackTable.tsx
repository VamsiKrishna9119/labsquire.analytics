import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { FunctionComponent, useEffect, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import TablePaginationComponent from "./TablePagination";
import { allTasksDataPageProps } from "@/interfaces/table";
const TanStackTableComponent: FunctionComponent<allTasksDataPageProps> = ({
  columns,
  data,
  loading,
  getData,
  paginationDetails,
  removeSortingForColumnIds,
}) => {
  const [rowSelection, setRowSelection] = useState<any>([]);
  const pathname = usePathname();
  const params = useSearchParams();

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    debugTable: true,

    state: {
      rowSelection,
    },
    onRowSelectionChange: setRowSelection,
  });

  const useParams = useSearchParams();
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(useParams.entries())))
  );

  useEffect(() => {
    setSearchParams(
      Object.fromEntries(new URLSearchParams(Array.from(useParams.entries())))
    );
  }, [useParams]);

  const getWidth = (id: string) => {
    const widthObj = columns.find((item: any) => item.id == id);
    const width = widthObj?.width;
    return width;
  };

  const capturePageNum = (value: number) => {
    getData({
      ...searchParams,
      limit: searchParams.limit as string,
      pageSize: searchParams.pageSize as string,
      page: value,
    });
  };

  const captureRowPerItems = (value: number) => {
    getData({
      ...searchParams,
      limit: value,
      pageSize: value,
      page: 1,
    });
  };

  const sortAndGetData = (header: any) => {
    if (
      removeSortingForColumnIds &&
      removeSortingForColumnIds?.length &&
      removeSortingForColumnIds.includes(header.id)
    ) {
      return;
    }
    let orderBy = header.id;
    let orderType = "asc";
    if ((searchParams?.order_by as string) == header.id) {
      if (searchParams?.order_type == "asc") {
        orderType = "desc";
      } else {
        orderBy = "";
        orderType = "";
      }
    }

    getData({
      ...searchParams,
      order_by: orderBy,
      order_type: orderType,
    });
  };

  return (
    <div className="defaultTable">
      <div className="tableContainer">
        <table
          className="table"
          border={0}
          style={{
            borderSpacing: " 0 1px",
            borderCollapse: "separate",
            width: "100%",
          }}
        >
          <thead
            className="thead"
            style={{
              height: "32px",
              position: "sticky",
              top: "-1px",
              zIndex: "9",
              color: "white",
            }}
          >
            {table
              .getHeaderGroups()
              .map((headerGroup: any, mainIndex: number) => (
                <tr className="table-row" key={mainIndex}>
                  {headerGroup.headers.map((header: any, index: number) => {
                    return (
                      <th
                        key={index}
                        className="tableHeaderRow"
                        colSpan={header.colSpan}
                        style={{
                          minWidth: getWidth(header.id),
                        }}
                      >
                        {header.isPlaceholder ? null : (
                          <div
                            className="cell"
                            style={{
                              display: "flex",
                              gap: "4px",
                              color: "grey",
                              cursor: "pointer",
                              alignItems: "center",
                            }}
                            onClick={() => sortAndGetData(header)}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}

                            <SortItems
                              searchParams={searchParams}
                              header={header}
                              removeSortingForColumnIds={
                                removeSortingForColumnIds
                              }
                            />
                          </div>
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
          </thead>
          <tbody className="tbody">
            {data?.length ? (
              table
                .getFilteredRowModel()
                .rows.map((row: any, mainIndex: number) => {
                  return (
                    <tr className="table-row" key={mainIndex}>
                      {row.getVisibleCells().map((cell: any, index: number) => {
                        return (
                          <td className="cell" key={index}>
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
            ) : !loading ? (
              <tr>
                <td colSpan={24}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "50vh",
                      width: "100%",
                    }}
                  >
                    <Image src="/no-data.svg" alt="" height={200} width={600} />
                    <p
                      style={{
                        fontSize: "clamp(26px, 1.04vw, 22px)",
                        margin: "0",
                        color: "#bf1b39",
                      }}
                    >
                      No Data
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              ""
            )}
          </tbody>
        </table>
      </div>

      <div className="listingPagination">
        {!loading && paginationDetails ? (
          <TablePaginationComponent
            paginationDetails={paginationDetails}
            capturePageNum={capturePageNum}
            captureRowPerItems={captureRowPerItems}
            values="Cases"
          />
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default TanStackTableComponent;

const SortItems = ({
  searchParams,
  header,
  removeSortingForColumnIds,
}: {
  searchParams: any;
  header: any;
  removeSortingForColumnIds?: string[];
}) => {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {searchParams.order_by == header.id ? (
        searchParams.order_type == "asc" ? (
          <Image src="/sort-asc.svg" height={15} width={15} alt="image" />
        ) : (
          <Image src="/sort-desc.svg" height={15} width={15} alt="image" />
        )
      ) : removeSortingForColumnIds?.includes(header.id) ? (
        ""
      ) : (
        <Image src="/unsorted.svg" height={15} width={15} alt="unsorted" />
      )}
    </div>
  );
};
