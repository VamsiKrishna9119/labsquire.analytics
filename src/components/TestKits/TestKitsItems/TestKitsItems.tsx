"use client"
import MultipleColumnsTableForTargets from '@/components/core/Table/MultitpleColumn/MultipleColumnTableForTargets';
import { prepareURLEncodedParams } from '@/components/utils/prepareUrlEncodedParams';
import { addKitItemAPI,deleteKitItemAPI, getAllKitsItemsAPI, upadateKitItemIdAPI } from '@/services/testKitsAPI';
import { Button, IconButton, TextField, Tooltip } from '@mui/material';
import { DeleteDialog } from '@/components/core/Dialogs/DeleteDialog';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { ChangeEvent, useEffect, useState } from 'react'
import { kitsitemscolumns } from './kitsitemscolumns';
import Image from "next/image";
import { toast, Toaster } from 'sonner';
import UpdateKitItemsDialoge from './UpdateKitItemsDialog';
import AddKitItemDialog from './AddKitItemsDialog';
import LoadingComponent from '@/components/core/LoadingComponent';

const TestKitItems = () => {
const [loading, setLoading] = useState<boolean>(false);
const [testKitsItemsData, setTestKitsItemsData] = useState([]);
const[errors,setErrors]=useState({})
const [deleteItemID, setDeleteItemID] = useState("");
const [updateItemID,setUpdateItemID]= useState<any>({})
const params = useSearchParams();
const pathname = usePathname();
const router = useRouter()
const [kitItemsDialogOpen, setKitItemsDialogOpen] = useState<boolean>(false);
const [kitItemsName,setKitItemName]= useState<any>("")
const [addKitItemDialogOpen,setAddKitItemDialogOpen]= useState<boolean>(false)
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

const handleAddKitItemsOpen = () => {
        setAddKitItemDialogOpen(true)
      };
      
const handleAddKitItemsClose = () => {
        setAddKitItemDialogOpen(false)
      };

const handleClickAdd=()=>{
        handleAddKitItemsOpen();
      };

const handleBack = () => {
  router.push(`/test-kits`);
      };
      
const getAllKitsItems = async ({
        orderBy = params.get("order_by") as string,
        orderType = params.get("order_type") as string,
        search_string = params.get("search_string") as string,
      }: Partial<testKitTypeProps>) => {
        setLoading(true);
        try{
          let queryParams: any = {

          };
          if (search_string) {
            queryParams["search_string"] = search_string;
          }    
          if (orderBy) {
            queryParams["order_by"] = orderBy;
          }
          if (orderType) {
            queryParams["order_type"] = orderType;
          }
          let queryString = prepareURLEncodedParams("", queryParams);
          router.push(`${pathname}${queryString}`);
          const response = await getAllKitsItemsAPI(queryParams)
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
         setUploading(true);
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
          setUploading(false);
        }
      };

  const addKitItems = async () => {
       setUploading(true)
        try {
          let body = {
              name:name,
          };
          const response = await addKitItemAPI(body);
          if (response?.status == 200 || response?.status == 201) {
            (response?.data);  
            toast.success(response?.message || "Add kit item Successfuly");
             getAllKitsItems({})
            handleAddKitItemsClose()
          }
           else if (response?.status == 422) {
             const validationerrors = response?.error_data;
              setErrors(validationerrors);
           }
        } catch (err: any) {
          console.log(err);
        } finally {
        setUploading(false);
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
         }  
         else if (response?.status == 422) {
          const validationerrors = response?.error_data;
           setErrors(validationerrors);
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

                  <Tooltip title="Edit">
                <IconButton
                   sx={{
                    paddingLeft:"0",
                    ":hover": {
                      backgroundColor: "transparent",
                    },
                  }}
                  onClick={()=>{
                    handleClick(info)
                  }}
                >
                  {/* <EditIcon/> */}
                  <Image
            alt="image"
            width={18}
            height={18}
        src="/action-edit-icon.svg"
          />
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
                    setDeleteItemID(info.row?.original?.lab_kit_items_id)
                    handleClickOpen()
                  }}
                >
                  {/* <DeleteIcon/> */}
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

      const onUpdateData = ({
        search_string= searchParams?.search_string,
      }: Partial<{
        search_string: string;
      }>) => {
        let queryParams: any = {};
        if (search_string) {
          queryParams["search_string"] = search_string;
        }
        router.push(`${pathname}${prepareURLEncodedParams("", queryParams)}`);
        let data = [...testKitsItemsData];
        if (search_string) {
          data = data.filter((item: any) =>
            item.lab_kit_items_name
              ?.toLowerCase()
              ?.includes(search_string?.toLowerCase()?.trim())
          );
        }
        setTestKitsItemsData(data)
      }
      useEffect(() => {
         getAllKitsItems({});
       }, []);

       useEffect(() => {
        setKitItemName(params.get("search_string") || "");
      }, [params]);

      useEffect(() => {
        setSearchParams(
          Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
        );
      }, [params]);
     
  return (
    <div className='tableFiltersContainer'>
   <IconButton onClick={handleBack}>
  <ArrowBackIcon />
</IconButton>

      <Button
     className="defaultBtn itemBtn"
          onClick={() => {
          setName("")
          handleClickAdd()
               }}
            >
      Add Test Kit Item
      </Button>
      <TextField
                className="formItemInput"
                id="outlined-basic"
                placeholder="Search Kit Items"
                variant="outlined"
                type="search"
                 value={kitItemsName}
                 onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setKitItemName(e.target.value);
                  onUpdateData({ search_string: e.target.value });
                }}
              />  

      <MultipleColumnsTableForTargets
          data={testKitsItemsData}
          loading={loading}
          columns={[...kitsitemscolumns,...actionTestItemsColumns]}
          getData={getAllKitsItems}
          searchParams={searchParams}
        />
  
          <DeleteDialog
          open={open}
          label={"Are you sure? you want to delete item?"}
          handleClose={handleClose}
          OnOKClick={deleteKitItem}
          uploading={uploading}
        />
          <UpdateKitItemsDialoge
           uploading={uploading}
           updateKitItemId={updateKitItemId}
           kitItemsDialogOpen={kitItemsDialogOpen}
           setKitItemsDialogOpen={setKitItemsDialogOpen}
           handleKitItemsClose={handleKitItemsClose}
           name={name}
           setName={setName}
           setErrors={setErrors}
           errors={errors}
          />
          <AddKitItemDialog
            uploading={uploading}
            addKitItems={addKitItems}
            addKitItemDialogOpen={addKitItemDialogOpen}
            name={name}
            errors={errors}
            setErrors={setErrors}
            setName={setName}
            setAddKitItemDialogOpen={setAddKitItemDialogOpen}
            handleAddKitItemsClose={handleAddKitItemsClose}
          />    

         <Toaster closeButton richColors  position='top-right'/> 
         <LoadingComponent loading={loading} />
    </div>
  )
}
export default TestKitItems
