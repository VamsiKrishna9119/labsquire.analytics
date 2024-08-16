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
  getAllFacilityIDsAPI,
  getSalesRepIDsAPI,
} from "@/services/testKitsAPI";
import { testKitsLabConstants } from "@/lib/constants/testKitsConstants";
import { InsertEmoticon } from "@mui/icons-material";
import { usePathname } from "next/navigation";

export const AddOrder = () => {
  const [salesRepId, setSalesRepID] = useState<any>([]);
  const [labItem, setLabItem] = useState<any>();
  const [formData, setFormData] = useState({
    lab_id: "",
    facility_id: "",
    sales_rep_id: "",
    requested_date: "",
    kit_item_id: "",
    kit_item_qty: "",
    status: "REQUESTED",
    approved_date: "",
    approved_by: "",
    delivered_date: "",
    delivered_by: "",
    delivery_track_number: "",
  });

  const pathname = usePathname();

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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

  const getAllFacilityIDs = async () => {
    try {
      let queryParams = {
        lab_id: labItem?.id,
      };
      const response = await getAllFacilityIDsAPI(queryParams);
      if (response?.status == 200 || response?.status == 201) {
        setSalesRepID(response?.data);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Order submitted:", formData);
    // Add form submission logic (e.g., send data to the backend)
  };

  const handleLabChange = (event: any, newValue: any) => {
    console.log(newValue);

    setLabItem(newValue);
  };

  useEffect(() => {
    getSalesRepIDs();
  }, []);

  return (
    <Container maxWidth="md">
      <Box sx={{ marginTop: 8 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Add New Order
        </Typography>
        <Box
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2, // Spacing between form fields
          }}
        >
          <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={testKitsLabConstants}
            onFocus={getAllFacilityIDs}
            getOptionLabel={(option: any) => option.title}
            onChange={handleLabChange}
            sx={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Select lab" />
            )}
          />
          <TextField
            label="Facility ID"
            name="facility_id"
            value={formData.lab_id}
            onChange={handleChange}
            required
            fullWidth
          />
          <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={labItem ? salesRepId : []}
            getOptionLabel={(option: any) => option.id}
            onFocus={getSalesRepIDs}
            sx={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Select SalesRepID" />
            )}
          />
          <TextField
            type="date"
            label="Requested Date"
            name="requested_date"
            value={formData.requested_date}
            onChange={handleChange}
            required
            fullWidth
            InputLabelProps={{
              shrink: true,
            }}
          />
          <TextField
            label="Kit Item ID"
            name="kit_item_id"
            value={formData.kit_item_id}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Kit Item Quantity"
            name="kit_item_qty"
            value={formData.kit_item_qty}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            fullWidth
          />
          {pathname?.includes("/test-kits/update") ? (
            <TextField
              type="date"
              label="Approved Date"
              name="approved_date"
              value={formData.approved_date}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{
                shrink: true,
              }}
            />
          ) : (
            ""
          )}
          {pathname?.includes("/test-kits/update") ? (
            <TextField
              label="Approved By"
              name="approved_by"
              value={formData.approved_by}
              onChange={handleChange}
              fullWidth
            />
          ) : (
            ""
          )}
          {pathname?.includes("/test-kits/update") ? (
            <TextField
              type="date"
              label="Delivered Date"
              name="delivered_date"
              value={formData.delivered_date}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{
                shrink: true,
              }}
            />
          ) : (
            ""
          )}
          {pathname?.includes("/test-kits/update") ? (
            <TextField
              label="Delivered By"
              name="delivered_by"
              value={formData.delivered_by}
              onChange={handleChange}
              fullWidth
            />
          ) : (
            ""
          )}
          {pathname?.includes("/test-kits/update") ? (
            <TextField
              label="Delivery Track Number"
              name="delivery_track_number"
              value={formData.delivery_track_number}
              onChange={handleChange}
              fullWidth
            />
          ) : (
            ""
          )}
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Submit Order
          </Button>
        </Box>
      </Box>
    </Container>
  );
};
