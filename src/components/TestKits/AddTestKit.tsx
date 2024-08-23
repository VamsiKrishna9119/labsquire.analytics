"use client";
import React, { useEffect, useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Grid,
  Autocomplete,
} from "@mui/material";
import {
  addTestKitOrderAPI,
  getAllFacilityIDsAPI,
  getSalesRepIDsAPI,
  getTestKitsItemsAPI,
  getUpdateSingleOrderAPI,
} from "@/services/testKitsAPI";
import {
  testKitsLabConstants,
  testKitsStatusConstants,
} from "@/lib/constants/testKitsConstants";
import {
  checkAllowedValidText,
  numberAllowedTextField,
} from "@/lib/constants/regexFormats";
import { useParams, usePathname, useRouter } from "next/navigation";
import { DatePicker } from "rsuite";
import { toast, Toaster } from "sonner";

export const AddOrder = () => {
  const [salesRepId, setSalesRepID] = useState<any>([]);
  const [facilityId, setFacilityId] = useState<any>([]);
  const [kitOrderData, setKitOderDate] = useState<any | null>({});
  const [statusItem, setStatusItem] = useState<any>({});
  const [facilityItem, setFacilityItem] = useState<any>({});
  const [salesRepItem, setSalesRepItem] = useState<any>({});
  const [KitItemsId, setKitItemId] = useState<any>([]);
  const [kitItemQulity, setKitItemQulity] = useState<any>({});
  const [labItem, setLabItem] = useState<any>();
  const [singleOrderData, setSingleOrderData] = useState<any>([]);
  const { order_id } = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const getSalesRepIDs = async () => {
    try {
      const response = await getSalesRepIDsAPI();
      if (response?.status == 200 || response?.status == 201) {
        setSalesRepID(response?.data);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const addTestKitOrder = async () => {
    try {
      let body = {
        lab_id: labItem?.id,
        facility_id: facilityItem?.facility_id,
        sales_rep_id: salesRepItem?.id,
        kit_item_id: KitItemsId?.lab_kit_items_id,
        kit_item_qty: kitItemQulity?.id,
        status: statusItem?.value,
        ...kitOrderData,
      };
      const response = await addTestKitOrderAPI(body);
      if (response?.status == 200 || response?.status == 201) {
        setSalesRepID(response?.data);
        toast.success(response?.message || "Add test kit order Successfuly");
        router.push("/test-kits");
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const getAllFacilityIDs = async () => {
    try {
      let queryParams = {
        lab_id: labItem?.id,
      };
      const response = await getAllFacilityIDsAPI(queryParams);
      if (response?.status == 200 || response?.status == 201) {
        setFacilityId(response?.data);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const getUpdateSingleOrder = async () => {
    try {
      const response = await getUpdateSingleOrderAPI(order_id);
      if (response?.status == 200 || response?.status == 201) {
        setSingleOrderData(response?.data);
        const defaultLab = testKitsLabConstants?.find(
          (item: any) => item?.id == response?.data?.labId
        )?.title;
        setLabItem(defaultLab);
        console.log(defaultLab, "asdfasdf");
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const getTestKitItems = async () => {
    try {
      const response = await getTestKitsItemsAPI();
      if (response?.status == 200 || response?.status == 201) {
        setKitItemId(response?.data);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const onFieldsChange = (event?: any) => {
    const { name, value } = event?.target;
    if (value && checkAllowedValidText(value)) {
      setKitOderDate((prev: any) => ({
        ...prev,
        [name]: value,
      }));
    } else {
      let temp = { ...kitOrderData };
      delete temp[name];
      setKitOderDate(temp);
    }
  };

  const handleLabChange = (event: any, newValue: any) => {
    setLabItem(newValue);
  };

  const handleFacilityChange = (event: any, newValue: any) => {
    setFacilityItem(newValue);
  };

  const handleSaledRepChange = (event: any, newValue: any) => {
    setSalesRepItem(newValue);
  };

  const handleKitItemChange = (event: any, newValue: any) => {
    setKitItemId(newValue);
  };

  const handleStatus = (event: any, newValue: any) => {
    setStatusItem(newValue);
  };
  useEffect(() => {
    getSalesRepIDs();
    getTestKitItems();
    if (pathname.includes("/test-kits/update-order")) {
      getUpdateSingleOrder();
    }
  }, []);

  return (
    <Container maxWidth="md">
      <Box sx={{ marginTop: 8 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {pathname?.includes("/test-kits/update-order")
            ? "Update Order"
            : "Add New Order"}
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={testKitsLabConstants?.length ? testKitsLabConstants : []}
            getOptionLabel={(option: any) => option.title}
            onChange={handleLabChange}
            sx={{ width: 300 }}
            value={labItem}
            renderInput={(params) => (
              <TextField {...params} label="Select lab" />
            )}
          />
          <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={labItem ? facilityId : []}
            getOptionLabel={(option: any) => option.facility_id}
            onFocus={getAllFacilityIDs}
            onChange={handleFacilityChange}
            value={singleOrderData?.facilityId}
            sx={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Select FacilityID" />
            )}
          />
          <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={salesRepId?.length ? salesRepId : []}
            getOptionLabel={(option: any) => option.id}
            onChange={handleSaledRepChange}
            onFocus={getSalesRepIDs}
            value={singleOrderData?.sales_rep_id}
            sx={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Select SalesRepID" />
            )}
          />
          <DatePicker
            className="defaultTextField"
            placeholder="Requested Date"
            value={singleOrderData?.requested_date}
            onChange={(value: any) =>
              onFieldsChange({
                target: {
                  name: "requested_date",
                  value,
                },
              })
            }
            format="MM/dd/yyyy"
            editable={false}
          />

          <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={KitItemsId?.length ? KitItemsId : []}
            getOptionLabel={(option: any) => option.lab_kit_items_id}
            onChange={handleKitItemChange}
            value={singleOrderData?.kit_item_id}
            sx={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Select Kit Item Id" />
            )}
          />

          <TextField
            label="Kit Item Quantity"
            name="kit_item_qty"
            value={kitOrderData.kit_item_qty}
            onChange={onFieldsChange}
            onInput={numberAllowedTextField}
            required
            fullWidth
          />
          <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={
              testKitsStatusConstants?.length ? testKitsStatusConstants : []
            }
            getOptionLabel={(option: any) => option.title}
            onChange={handleStatus}
            onFocus={getSalesRepIDs}
            sx={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Select Status" />
            )}
          />
          {pathname?.includes("/test-kits/update-order") ? (
            <TextField
              type="date"
              label="Approved Date"
              name="approved_date"
              value={kitOrderData.approved_date}
              onChange={onFieldsChange}
              fullWidth
              InputLabelProps={{
                shrink: true,
              }}
            />
          ) : (
            ""
          )}
          {pathname?.includes("/test-kits/update-order") ? (
            <TextField
              label="Approved By"
              name="approved_by"
              value={kitOrderData.approved_by}
              onChange={onFieldsChange}
              fullWidth
            />
          ) : (
            ""
          )}
          {pathname?.includes("/test-kits/update-order") ? (
            <TextField
              type="date"
              label="Delivered Date"
              name="delivered_date"
              value={kitOrderData.delivered_date}
              onChange={onFieldsChange}
              fullWidth
              InputLabelProps={{
                shrink: true,
              }}
            />
          ) : (
            ""
          )}
          {pathname?.includes("/test-kits/update-order") ? (
            <TextField
              label="Delivered By"
              name="delivered_by"
              value={singleOrderData.delivered_by}
              onChange={onFieldsChange}
              fullWidth
            />
          ) : (
            ""
          )}
          {pathname?.includes("/test-kits/update-order") ? (
            <TextField
              label="Delivery Track Number"
              name="delivery_track_number"
              value={singleOrderData.delivery_track_number}
              onChange={onFieldsChange}
              fullWidth
            />
          ) : (
            ""
          )}
          <Button variant="contained" color="primary" onClick={addTestKitOrder}>
            Submit
          </Button>
          <Toaster closeButton richColors position="top-right" />
        </Box>
      </Box>
    </Container>
  );
};
