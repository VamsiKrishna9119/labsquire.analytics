"use client"
import { testKitsLabConstants } from '@/lib/constants/testKitsConstants';
import { getSingleViewOrderIdAPI } from '@/services/testKitsAPI';
import { ArrowBack } from '@mui/icons-material';
import { Autocomplete, Box, Container, Grid, TextField, Typography } from '@mui/material';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { DatePicker } from 'rsuite';

const ViewOrder = () => {
  const { order_id } = useParams();
  const[viewOrder,setViewOrder]= useState<any>([])

  const getSingleViewOrder = async () => {
    try {
      const response = await getSingleViewOrderIdAPI(order_id);
      if (response?.status == 200 || response?.status == 201) {
        setViewOrder(response?.data);
        console.log(response,"sss")
      }
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getSingleViewOrder()
  }, []);

  return (
    <Container maxWidth="lg">
    <div id="View order">
      <div className="header">
        <div
          className="w-[30px] h-[30px] border border-[#BF1B39] flex items-center justify-center mr-5 rounded cursor-pointer hover:bg-#bf1b39"
        >
          <ArrowBack className="w-[20px] text-[#bf1b39]" />
        </div>
        <Typography
          className="heading"
          variant="h4"
          component="h1"
          gutterBottom
        >
        </Typography>
      </div>
      <Box>
        <Grid container spacing={2}>
          <Grid item xs={4}>
            <label>
              Select Lab<span style={{ color: "red" }}>*</span>
            </label>
           <p>{testKitsLabConstants?.find((item:any)=>item?.id==viewOrder?.labId)?.title}</p>
          </Grid>
          <Grid item xs={4}>
            <label>
               Facility<span style={{ color: "red" }}>*</span>
            </label>
            <p>{viewOrder.facilityId}</p>
          </Grid>
          <Grid item xs={4}>
            <label>
              Select SalesRep<span style={{ color: "red" }}>*</span>
            </label>
          
          </Grid>
          <Grid item xs={4}>
            <label>
              Select Requested Date<span style={{ color: "red" }}>*</span>
            </label>
            <DatePicker
              style={{ width: "100%" }}
              defaultValue={new Date()}
              // shouldDisableDate={(date) =>
              //   isBefore(startOfDay(date), startOfDay(new Date()))
              // }
              className="defaultTextField"
              placeholder="Select Requested Date"
            />

          </Grid>
          <Grid item xs={4}>
            <label>
              Select Kit Item Name<span style={{ color: "red" }}>*</span>
            </label>
            <Autocomplete
              className="defaultAutoComplete"
              disablePortal
              id="combo-box-demo"
              options={[]}
              // options={KitItemId?.length ? KitItemId : []}
              // getOptionLabel={(option: any) => option.lab_kit_items_name}
              // onChange={handleKitItemChange}
              // onFocus={getSalesRepIDs}
              // value={selectedSalesRep || null}
              style={{ width: "100%" }}
              renderInput={(params) => (
                <TextField {...params} placeholder="Select SalesRep" />
              )}
              />
          </Grid>
          <Grid item xs={4}>
            <label>
              Kit Item Quantity<span style={{ color: "red" }}>*</span>
            </label>
            <TextField
              className="defaultTextField "
              placeholder="Enter Kit Item Quantity"
              name="kitItemQty"
              // value={singleOrderData.kitItemQty || ""}
              // onChange={onFieldsChange}
              // onInput={numberAllowedTextField}
              fullWidth
            />
          </Grid>
          <Grid item xs={4}>
            <label>
              Select Status<span style={{ color: "red" }}>*</span>
            </label>
            <Autocomplete
              className="defaultAutoComplete"
              disablePortal
              id="combo-box-demo"
              options={[]}
              // options
              // // options={
              // //   // testKitsStatusConstants?.length ? testKitsStatusConstants : []
              // // }
              // getOptionLabel={(option: any) => option.title}
              // disabled={!order_id}
              // // onChange={handleStatus}
              // // onFocus={getSalesRepIDs}
              // // value={selectedStatus || null}
              style={{ width: "100%" }}
              renderInput={(params) => (
                <TextField {...params} placeholder="Select Status" />
              )}
            />
          </Grid>
              <Grid item xs={4}>
                    <label>Approved Date</label>
                    <DatePicker
                      style={{ width: "100%" }}
                      className="defaultTextField"
                      placeholder="Approved Date"
                      // shouldDisableDate={(date) =>
                      //   isBefore(startOfDay(date), startOfDay(new Date()))
                      // }
                      // value={singleOrderData.approvedDate}
                      // onChange={onFieldsChange}
                        format="dd/MM/yyyy"
                    />
              </Grid>
              <Grid item xs={4}>
                    <label>Approved By</label>
                    <TextField
                      className="defaultTextField"
                      placeholder="Enter Approved By"
                      name="approved_by"
                      // value={kitOrderData.approved_by}
                      // onChange={onFieldsChange}
                      // onInput={numberAllowedTextFieldValue}
                      fullWidth
                    />
              </Grid>
              <Grid item xs={4}>
                    <label>Delivered Date</label>
                    <DatePicker
                      style={{ width: "100%" }}
                      className="defaultTextField"
                      placeholder="Delivered Date"
                      name="delivered_date"
                      // shouldDisableDate={(date) =>
                      //   isBefore(startOfDay(date), startOfDay(new Date()))
                      // }
                      // value={kitOrderData.delivered_date}
                      // onChange={onFieldsChange}
                      format="dd/MM/yyyy"
                    />
              </Grid>
              <Grid item xs={4}>
                    <label>Delivered By</label>
                    <TextField
                      className="defaultTextField"
                      placeholder="Enter Delivered By"
                      name="delivered_by"
                      // value={singleOrderData.delivered_by}
                      // onChange={onFieldsChange}
                      // onInput={numberAllowedTextFieldValue}
                      // fullWidth
                    />
              </Grid>
              <Grid item xs={4}>
                    <label>Delivery Track Number</label>
                    <TextField
                      className="defaultTextField"
                      placeholder="Enter Delivery Track Number"
                      name="deliveryTrackNumber"
                      // value={singleOrderData.deliveryTrackNumber || ""}
                      // onChange={onFieldsChange}
                      // onInput={numberAllowedTextFieldValue}
                      // fullWidth
                    />
              </Grid>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ backgroundColor: "orange", color: "white" }}>
                    <th style={{ border: "1px solid black", padding: "8px" }}>
                      Kit Item Id
                    </th>
                    <th style={{ border: "1px solid black", padding: "8px" }}>
                      Kit Item Qty
                    </th>
                    <th style={{ border: "1px solid black", padding: "8px" }}>
                      Kit Item Units
                    </th>
                  </tr>
                </thead>
                <tbody>
                 {/* {firstHalf.map((item: any, index: any) => (  
                    <tr key={index}>
                      <td
                        style={{ border: "1px solid black", padding: "8px" }}
                      >
                        {item.lab_kit_items_name}
                      </td>
                      <td
                        style={{ border: "1px solid black", padding: "8px" }}
                      >
                      </td>
                    </tr>
                 ))} */}
                </tbody>
              </table>
            </Grid>
            <Grid item xs={6}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ backgroundColor: "orange", color: "white" }}>
                    <th style={{ border: "1px solid black", padding: "8px" }}>
                      Kit Item Id
                    </th>
                    <th style={{ border: "1px solid black", padding: "8px" }}>
                      Kit Item Qty
                    </th>
                    <th style={{ border: "1px solid black", padding: "8px" }}>
                      Kit Item Units
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {/* {secondHalf.map((item: any, index: any) => (
                    <tr key={index}>
                      <td
                        style={{ border: "1px solid black", padding: "8px" }}
                      >
                        {item.lab_kit_items_name}
                      </td>
                      <td
                        style={{ border: "1px solid black", padding: "8px" }}
                      >
                      </td>
                    </tr>
                  ))} */}
                </tbody>
              </table>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </div>
  </Container>


  )
}
export default ViewOrder
