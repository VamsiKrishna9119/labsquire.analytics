"use client";
import {
  deleteKitOrderAPI,
  getAllTestKitsAPI,
  getAllTestOrdersExportAPI,
} from "@/services/testKitsAPI";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { IconButton, Tooltip } from "@mui/material";
import { addSerial } from "@/lib/Pipes/addSerial";
import Image from "next/image";
import { useEffect, useState } from "react";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { remainingColumns, testKitCoulumns } from "./testkitcolumns";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { prepareURLEncodedParams } from "../utils/prepareUrlEncodedParams";
import { TestKitsFilter } from "./TestKitsFilters";
import { UpdateStatusColumn } from "./UpdateStatusColumn";
import { toast, Toaster } from "sonner";
import LoadingComponent from "../core/LoadingComponent";
import { DeleteDialog } from "../core/Dialogs/DeleteDialog";
import { TablePaginationComponent } from "../core/Table/MultitpleColumn/TablePagination";

export const TestKits = () => {
  const [testKitsData, setTestKitsData] = useState([]);
  const [exportData, setExportData] = useState([]);
  const [uploading, setUploading] = useState<boolean>(false);
  const [paginationDetails, setPaginationDetails] = useState({});
  const [loading, setLoading] = useState<boolean>(false);
  const [totalSumValues, setTotalSumValues] = useState([]);
  const [mount, setMount] = useState(false);
  const [deleteOrderID, setDeleteOrderID] = useState("");
  const [open, setOpen] = useState(false);
  const [orderID, setOrderID] = useState("");
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
  );

  const exportheaders = [
    "Sl.No",
    "Orderid",
    "Facilityname",
    "Labname",
    "Salesrepname",
    "Kititemname",
    "Status",
    "Approveddate",
    "Requesteddate",
  ];

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const convertToCSV = (objArray: any) => {
    const Array =
      typeof objArray !== "object" ? JSON.parse(objArray) : objArray;
    let str = "";
    str += exportheaders.join(",") + "\r\n";
    for (let i = 0; i < Array.length; i++) {
      let line = "";
      line += i + 1 + ",";
      for (let j = 1; j < exportheaders.length; j++) {
        const header = exportheaders[j];
        line +=
          Array[i][header] !== undefined && Array[i][header] !== null
            ? Array[i][header]
            : "";
        if (j < exportheaders.length - 1) line += ",";
      }
      str += line + "\r\n";
    }
    return str;
  };

  const downloadCSV = async (data: any, fileName: any) => {
    const csvData = new Blob([convertToCSV(data)], { type: "text/csv" });
    const csvURL = URL.createObjectURL(csvData);
    const link = document.createElement("a");
    link.href = csvURL;
    link.download = `${fileName}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getAllTestKits = async ({
    page = params.get("page") as string,
    limit = params.get("limit") as string,
    orderBy = params.get("order_by") as string,
    orderType = params.get("order_type") as string,
    search_string = params.get("search_string") as string,
  }: Partial<testKitTypeProps>) => {
    setLoading(true);
    try {
      let queryParams: any = {
        page: page ? page : 1,
        limit: limit ? limit : 10,
      };
      if (orderBy) {
        queryParams["order_by"] = orderBy;
      }
      if (orderType) {
        queryParams["order_type"] = orderType;
      }
      if (search_string) {
        queryParams["search_string"] = search_string;
      }

      let queryString = prepareURLEncodedParams("", queryParams);
      router.push(`${pathname}${queryString}`);
      const response = await getAllTestKitsAPI(
        queryParams.page || 1,
        queryParams.limit || 10,
        queryParams
      );
      if (response.status !== 200) {
      } else {
        const { data, ...rest } = response;
        const modifieData = addSerial(
          response.data,
          queryParams.page,
          response.data?.length
        );
        setTestKitsData(modifieData);
        setPaginationDetails(rest);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const getAllTestOrdersExport = async () => {
    setLoading(true);
    try {
      let queryParams = {};
      const response: any = await getAllTestOrdersExportAPI(queryParams);
      setExportData(response);
      await downloadCSV(response, "");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatusCoumn = [
    {
      accessorFn: (row: any) => row.status,
      id: "status",
      enableSorting: false,
      header: () => <span>Kit Status</span>,
      footer: (props: any) => props.column.id,
      width: "100px",
      minWidth: "100px",
      maxWidth: "100px",
      cell: (info: any) => {
        return (
          <div>
            {" "}
            {
              <UpdateStatusColumn
                row={info?.row?.original}
                getAllTestKits={getAllTestKits}
              />
            }
          </div>
        );
      },
    },
  ];

  const deleteKitOrder = async () => {
    setUploading(true);
    try {
      const response = await deleteKitOrderAPI(deleteOrderID);
      if (response?.status == 200 || response?.status == 201) {
        getAllTestKits({});
        toast.success(response?.message || "Order deleted Successfully");
        handleClose();
      } else {
        getAllTestKits({});
        toast.error(response?.message || "Failed to delete Order");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setUploading(false);
    }
  };

  const actionColumns = [
    {
      accessorFn: (row: any) => row?.actions,
      id: "actions",
      enableSorting: false,
      header: () => <span>Actions</span>,
      footer: (props: any) => props.column.id,
      width: "100px",
      minWidth: "100px",
      maxWidth: "100px",
      cell: (info: any) => {
        return (
          <span style={{ display: "flex" }}>
            <Tooltip title="Edit">
              <IconButton
                sx={{
                  paddingLeft: "0",
                  ":hover": {
                    backgroundColor: "transparent",
                  },
                }}
                onClick={() => {
                  router.push(
                    `/test-kits/update-order/${info.row?.original?.id}`
                  );
                }}
              >
                <Image
                  alt="image"
                  width={18}
                  height={18}
                  src="/action-edit-icon.svg"
                />
              </IconButton>
            </Tooltip>

            <Tooltip title="View">
              <IconButton
                sx={{
                  ":hover": {
                    backgroundColor: "transparent",
                  },
                }}
                onClick={() => {
                  router.push(
                    `/test-kits/view-order/${info.row?.original?.id}`
                  );
                }}
              >
                <VisibilityIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete">
              <IconButton
                sx={{
                  ":hover": {
                    backgroundColor: "transparent",
                  },
                }}
                onClick={() => {
                  setDeleteOrderID(info.row?.original?.id);
                  handleClickOpen();
                }}
              >
                <Image
                  alt="image"
                  width={18}
                  height={18}
                  src="/delete-icon.svg"
                />
              </IconButton>
            </Tooltip>
          </span>
        );
      },
    },
  ];

  const capturePageNum = (value: string) => {
    getAllTestKits({
      ...searchParams,
      limit: searchParams.limit as string,
      page: value,
    });
  };

  const captureRowPerItems = (value?: number) => {
    getAllTestKits({
      ...searchParams,
      limit: value,
      page: 1,
    });
  };

  useEffect(() => {
    setSearchParams(
      Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
    );
  }, [params]);

  useEffect(() => {
    setOrderID(searchParams?.search_string as string);
  }, [searchParams?.search_string]);
  useEffect(() => {
    let debounce = setTimeout(() => {
      callGetAllOrdersFunction();
    }, 500);
    return () => clearInterval(debounce);
  }, [orderID]);

  const callGetAllOrdersFunction = () => {
    getAllTestKits({
      search_string: orderID,
    });
  };

  return (
    <div id="testKits">
      <TestKitsFilter
        setOrderID={setOrderID}
        getAllTestKits={getAllTestKits}
        getAllTestOrdersExport={getAllTestOrdersExport}
        orderID={orderID}
      />
      <div className="s-no">
        <MultipleColumnsTableForTargets
          paginationDetails={paginationDetails}
          data={testKitsData}
          loading={loading}
          columns={[
            ...testKitCoulumns,
            ...updateStatusCoumn,
            ...remainingColumns,
            ...actionColumns,
          ]}
          getData={getAllTestKits}
          anotherSumValues={totalSumValues}
          searchParams={searchParams}
          totalSumValues={[]}
        />
        <div
          className="listingPagination"
          // style={{
          //   display: "flex",
          //   justifyContent: "flex-end",
          //   width: "100%",
          // }}
        >
          <TablePaginationComponent
            captureRowPerItems={captureRowPerItems}
            capturePageNum={capturePageNum}
            paginationDetails={paginationDetails}
          />
        </div>
      </div>
      <LoadingComponent loading={loading} />
      <Toaster closeButton richColors position="top-right" />
      <DeleteDialog
        open={open}
        label={"Are you sure? you want to delete order?"}
        handleClose={handleClose}
        OnOKClick={deleteKitOrder}
        uploading={uploading}
      />
    </div>
  );
};
