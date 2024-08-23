"use client";
import {
  deleteKitOrderAPI,
  getAllTestKitsAPI,
  getAllTestOrdersExportAPI,
} from "@/services/testKitsAPI";
import { useEffect, useState } from "react";
import MultipleColumnsTableForTargets from "../core/Table/MultitpleColumn/MultipleColumnTableForTargets";
import { remainingColumns, testKitCoulumns } from "./testkitcolumns";
import { IconButton } from "@mui/material";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { prepareURLEncodedParams } from "../utils/prepareUrlEncodedParams";
import { TestKitsFilter } from "./TestKitsFilters";
import { UpdateStatusColumn } from "./UpdateStatusColumn";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast, Toaster } from "sonner";
import LoadingComponent from "../core/LoadingComponent";
import { DeleteDialog } from "../core/Dialogs/DeleteDialog";

export const TestKits = () => {
  const [testKitsData, setTestKitsData] = useState([]);
  const [exportData, setExportData] = useState([]);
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
    "Labkit Order Id",
    "Facility Name",
    "Lab Name",
    "Sales Rep Name",
    "Kit Item Name",
    "Labkit Status",
    "Labkit Approved Date",
    "Labkit Kit Item Qty",
    "Labkit Requested Date",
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
    sortBy = params.get("sort_by") as string,
    sortType = params.get("sort_type") as string,
    search_string = params.get("search_string") as string,
  }: Partial<testKitTypeProps>) => {
    setLoading(true);
    try {
      let queryParams: any = {
        page: page ? page : 1,
        limit: limit ? limit : 10,
      };
      if (sortBy) {
        queryParams["sort_by"] = sortBy;
      }
      if (sortType) {
        queryParams["sort_type"] = sortType;
      }
      if (search_string) {
        queryParams["search_string"] = search_string;
      }

      let queryString = prepareURLEncodedParams("", queryParams);
      router.push(`${pathname}${queryString}`);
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

  const getAllTestOrdersExport = async () => {
    setLoading(true);
    try {
      let queryParams = {};
      const response: any = await getAllTestOrdersExportAPI(queryParams);
      setExportData(response);
      await downloadCSV(response, "");
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatusCoumn = [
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
    setLoading(true);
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
          <span style={{ display: "flex" }}>
            <IconButton
              onClick={() => {
                router.push(`/test-kits/add-order`);
              }}
            >
              <AddIcon />
            </IconButton>
            <IconButton
              onClick={() => {
                router.push(
                  `/test-kits/update-order/${info.row?.original?.labKit_orders}`
                );
              }}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              onClick={() => {
                setDeleteOrderID(info.row?.original?.labKit_orders);
                handleClickOpen();
              }}
            >
              <DeleteIcon />
            </IconButton>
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

  useEffect(() => {
    if (mount) {
      let debounce = setTimeout(() => {
        getAllTestKits({
          page: 1,
          search_string: orderID,
        });
      }, 500);
      return () => clearInterval(debounce);
    } else {
      setOrderID(
        params.get("search_string")
          ? (params.get("search_string") as string)
          : ""
      );
      setMount(true);
    }
  }, [orderID]);

  return (
    <div id="salesRepSalaries">
      <div>
        <TestKitsFilter
          setOrderID={setOrderID}
          getAllTestKits={getAllTestKits}
          getAllTestOrdersExport={getAllTestOrdersExport}
          orderID={orderID}
        />
      </div>
      <div className="s-no">
        {" "}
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
        />
        <DeleteDialog
          open={open}
          label={"Are you Sure? You want to delete Order?"}
          handleClose={handleClose}
          OnOKClick={deleteKitOrder}
        />
      </div>
      <LoadingComponent loading={loading} />
      <Toaster closeButton richColors position="top-right" />
    </div>
  );
};
