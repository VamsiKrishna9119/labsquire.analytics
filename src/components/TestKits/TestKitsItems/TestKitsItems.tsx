"use client"
import MultipleColumnsTableForTargets from '@/components/core/Table/MultitpleColumn/MultipleColumnTableForTargets';
import { prepareURLEncodedParams } from '@/components/utils/prepareUrlEncodedParams';
import { deleteKitItemAPI, getAllKitsItemsAPI, upadateKitItemIdAPI } from '@/services/testKitsAPI';
import { IconButton } from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { DeleteDialog } from '@/components/core/Dialogs/DeleteDialog';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { kitsitemscolumns } from './kitsitemscolumns';
import { toast, Toaster } from 'sonner';
import UpdateKitItemsDialoge from './UpdateKitItemsDialog';

const TestKitItems = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [testKitsItemsData, setTestKitsItemsData] = useState([]);
    const [deleteItemID, setDeleteItemID] = useState("");
    const [updateItemID,setUpdateItemID]= useState<any>({})
    const params = useSearchParams();
    const pathname = usePathname();
    const router = useRouter()
    const [kitItemsDialogOpen, setKitItemsDialogOpen] = useState<boolean>(false);
    const [name,setName]=useState("")
    const [uploading, setUploading] = useState<boolean>(false);
    const [open, setOpen] = useState(false);
    const [searchParams, setSearchParams] = useState(
        Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
      );
 
      const handleClickOpen = () => {
        setOpen(true);
      };
    
      const handleClose = () => {
        setOpen(false);
      };
      const handleKitItemsOpen = () => {
        setKitItemsDialogOpen(true)
      };
      
      const handleKitItemsClose = () => {
        setKitItemsDialogOpen(false)
      };

      const handleClick = (info: any) => {
        setUpdateItemID(info.row?.original);
        setName(info.row?.original?.lab_kit_items_name);
        handleKitItemsOpen();
      };

    const getAllKitsItems = async ({
        search_string = params.get("search_string") as string,
      }: Partial<testKitTypeProps>) => {
        setLoading(true);
        try {
          let queryParams: any = {
          };
          if (search_string) {
            queryParams["search_string"] = search_string;
          }    
          let queryString = prepareURLEncodedParams("", queryParams);
          router.push(`${pathname}${queryString}`);
          const response = await getAllKitsItemsAPI()
          if (response.status !== 200) {
          } else {
            const { data, ...rest } = response;
            setTestKitsItemsData(response.data);
          }
        } catch (err: any) {
          console.log(err);
        } finally {
          setLoading(false);
        }
      };

    const deleteKitItem = async () => {
         setLoading(true);
          try {
          const response = await deleteKitItemAPI(deleteItemID);
          if (response?.status == 200 || response?.status == 201) {
            getAllKitsItems({});
            handleClose();
            toast.success(response?.message || "Item deleted Successfully");
          } else {
            getAllKitsItems({});
            toast.error(response?.message || "Failed to delete Order");
          }
        } catch (err: any) {
          console.log(err);
        } finally {
          setLoading(false);
        }
      };

    const updateKitItemId= async()=>{
        setUploading(true)
       try{
          const body = {
           name:name,
            };
     const response = await upadateKitItemIdAPI(updateItemID?.lab_kit_items_id,body)
         if (response?.status == 200 || response?.status == 201) {
         toast.success(response?.message || "Status changed Successfully")
          getAllKitsItems({})
          handleKitItemsClose()
         }else {
          throw response
         }
         } catch (err: any) {
           console.error(err);
         }
         finally{
          setUploading(false)
         }
      } 
     
    const actionTestItemsColumns = [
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
                  onClick={()=>{
                    handleClick(info)
                  }}
                >
                  <EditIcon/>
                </IconButton>

                <IconButton
                  onClick={() => {
                    setDeleteItemID(info.row?.original?.lab_kit_items_id)
                    handleClickOpen()
                  }}
                >
                  <DeleteIcon/>
                </IconButton>
              </span>
            );
          },
        },
      ];
    
      useEffect(() => {
        getAllKitsItems({});
      }, []);
      
  return (
    <div>
      <MultipleColumnsTableForTargets
          data={testKitsItemsData}
          loading={loading}
          columns={[...kitsitemscolumns,...actionTestItemsColumns]}
          getData={getAllKitsItems}
          searchParams={searchParams}
        />
          <DeleteDialog
          open={open}
          label={"Are you Sure? You want to delete Item?"}
          handleClose={handleClose}
          OnOKClick={deleteKitItem}
        />
          <UpdateKitItemsDialoge
           uploading={uploading}
           updateKitItemId={updateKitItemId}
           kitItemsDialogOpen={kitItemsDialogOpen}
           setKitItemsDialogOpen={setKitItemsDialogOpen}
           handleKitItemsClose={handleKitItemsClose}
           name={name}
           setName={setName}
          />    
         <Toaster closeButton richColors  position='top-right'/> 
    </div>
  )
}
export default TestKitItems
