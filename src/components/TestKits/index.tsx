"use client";
import { getAllTestKitsAPI } from "@/services/testKitsAPI";
import { useEffect, useState } from "react";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { testKitCoulumns } from "./testkitcolumns";
import { Button } from "@mui/material";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { prepareURLEncodedParams } from "../utils/prepareUrlEncodedParams";

export const TestKits = () => {
  const [testKitsData, setTestKitsData] = useState([]);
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
  }: Partial<testKitTypeProps>) => {
    try {
      let queryParams = {
        page: page ? page : 1,
        limit: limit ? limit : 10,
      };
      let queryString = prepareURLEncodedParams("", queryParams);
      router.push(`${pathname}${queryString}`);
      setLoading(true);
      const response = await getAllTestKitsAPI("1", "10");
      if (response.status !== 200) {
        console.log(response);
      } else {
        setTestKitsData(response.data);
      }
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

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
    <div>
      <MultipleColumnsTableForTargets
        data={testKitsData}
        loading={loading}
        columns={[...testKitCoulumns, ...actionColumns]}
        getData={getAllTestKits}
        // totalSumValues={coloumSums}
        anotherSumValues={totalSumValues}
      />
    </div>
  );
};
