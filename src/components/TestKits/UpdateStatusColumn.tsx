import { testKitsStatusConstants } from "@/lib/constants";
import { testKitsStatus } from "@/lib/helpers/apiHelpers";
import { upadateIdByStatusAPI } from "@/services/testKitsAPI";
import { Chip, MenuItem, Tooltip } from "@mui/material";
import { useState } from "react";
import { toast, Toaster } from "sonner";
import UpdateStatusDialoge from "./UpdateStatusDialoge";

export const UpdateStatusColumn = ({ row, getAllTestKits }: any) => {
  const [statusDialogOpen, setStatusDialogOpen] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);
  const [statusObject, setStatusObject] = useState<any>({});

  const updateIdByStatus = async () => {
    setUploading(true);
    try {
      const body = {
        status: statusObject?.value,
      };
      const response = await upadateIdByStatusAPI(row?.labKitOrders, body);
      if (response?.status == 200 || response?.status == 201) {
        toast.success(response?.message || "Status changed Successfully");
        handleStatusClose();
        getAllTestKits({});
      } else {
        throw response;
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleStatusOpen = () => {
    setStatusDialogOpen(true);
  };

  const handleStatusClose = () => {
    setStatusDialogOpen(false);
  };

  return (
    <div>
      <div>
        <Tooltip
          componentsProps={{
            tooltip: {
              sx: {
                backgroundColor: "#ffffff",
                color: "#000000",
                borderRadius: 2,
                padding: "3px 5px",
                boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
              },
            },
          }}
          PopperProps={{
            sx: {
              zIndex: 9999,
              maxWidth: 200,
              whiteSpace: "normal",
              overflowWrap: "break-word",
            },
            modifiers: [
              {
                name: "preventOverflow",
                options: {
                  boundary: "viewport",
                  altBoundary: true,
                },
              },
              {
                name: "flip",
                options: {
                  fallbackPlacements: ["top", "bottom", "left", "right"],
                },
              },
            ],
          }}
          title={testKitsStatusConstants?.map((item: any, index: any) => {
            return (
              <div key={index} style={{ cursor: "not-allowed" }}>
                <MenuItem
                  key={index}
                  disabled={row.status == item.value}
                  onClick={() => {
                    setStatusObject(item);
                    handleStatusOpen();
                  }}
                  sx={{
                    "&.Mui-disabled": {
                      color: "gray",
                      fontSize: "13px",
                    },
                    fontSize: "13px",
                    "&:hover": {
                      backgroundColor: "#0a5da6",
                      color: "#ffffff",
                    },
                  }}
                >
                  {item.title}
                </MenuItem>
              </div>
            );
          })}
        >
          <Chip
            label={testKitsStatus(row)}
            color="primary"
            sx={{
              color: "#ffffff",
              borderRadius: "15px",
              height: "20px",
              fontSize: "10px",
              fontWeight: "500",
              lineHeight: "16px",
              padding: "0",
              minWidth: "80px",
            }}
          />
        </Tooltip>{" "}
      </div>
      <Toaster closeButton richColors position="top-right" />
      <UpdateStatusDialoge
        uploading={uploading}
        updateIdByStatus={updateIdByStatus}
        label={"Are you sure? You want to update status?"}
        statusDialogOpen={statusDialogOpen}
        setStatusDialogOpen={setStatusDialogOpen}
        handleStatusClose={handleStatusClose}
      />
    </div>
  );
};
