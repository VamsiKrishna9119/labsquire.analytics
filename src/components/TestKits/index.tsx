"use client";
import { getAllTestKitsAPI } from "@/services/testKitsAPI";
import { useEffect, useState } from "react";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { remainingColumns, testKitCoulumns } from "./testkitcolumns";
import { Button } from "@mui/material";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { prepareURLEncodedParams } from "../utils/prepareUrlEncodedParams";
import { TestKitsFilter } from "./TestKitsFilters";
import { UpdateStatusColumn } from "./UpdateStatusColumn";

export const TestKits = () => {
  const [testKitsData, setTestKitsData] = useState([]);
  const [paginationDetails, setPaginationDetails] = useState({});
  const [loading, setLoading] = useState<boolean>(false);
  const [totalSumValues, setTotalSumValues] = useState([]);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
  );
  const getAllTestKits = async ({
    page = params.get("page") as string,
    limit = params.get("limit") as string,
    order_by = params.get("order_by") as string,
    order_type = params.get("order_type") as string,
  }: Partial<testKitTypeProps>) => {
    console.log(page, "clicked value");
    try {
      let queryParams: any = {
        page: page ? page : 1,
        limit: limit ? limit : 10,
        order_by: order_by ? order_by : "labKit_requested_date",
        order_type: order_type ? order_type : "desc",
      };

      let queryString = prepareURLEncodedParams("", queryParams);
      router.push(`${pathname}${queryString}`);
      setLoading(true);
      const response = await getAllTestKitsAPI(
        queryParams.page,
        queryParams?.limit,
        queryParams
      );
      if (response.status !== 200) {
      } else {
        const { data, ...rest } = response;
        setTestKitsData(response.data);
        setPaginationDetails(rest);
      }
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatusCoumn=[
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
        return       (
         <div> {
          <UpdateStatusColumn row={info?.row?.original} getAllTestKits={getAllTestKits}/>
          }</div>
        )
      },
    },
  ]

  const actionColumns = [
    {
      accessorFn: (row: any) => row?.actions,
      id: "actions",
      enableSorting: false,
      header: () => <span>Actions</span>,
      footer: (props: any) => props.column.id,
      width: "60px",
      minWidth: "60px",
      maxWidth: "60px",
      cell: (info: any) => {
        return (
          <span>
            <Button>Update</Button>
            <Button>Add</Button>
          </span>
        );
      },
    },
  ];

  useEffect(() => {
    setSearchParams(
      Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
    );
  }, [params]);

  useEffect(() => {
    getAllTestKits({});
  }, []);
  return (
    <div id="salesRepSalaries">
      <div>
        <TestKitsFilter />
      </div>
      <div className="s-no">
        {" "}
        <MultipleColumnsTableForTargets
          paginationDetails={paginationDetails}
          data={testKitsData}
          loading={loading}
          columns={[...testKitCoulumns,...updateStatusCoumn,...remainingColumns, ...actionColumns]}
          getData={getAllTestKits}
          // totalSumValues={coloumSums}
          anotherSumValues={totalSumValues}
          searchParams={searchParams}
        />
      </div>
    </div>
  );
};
