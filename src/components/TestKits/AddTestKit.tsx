"use client";
import React, { useEffect, useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Autocomplete,
  Grid,
} from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import {
  addTestKitOrderAPI,
  getAllFacilityIDsAPI,
  getSalesRepIDsAPI,
  getSingleKitOrderAPI,
  getTestKitsItemsAPI,
  UpdateSingleOrderAPI,
} from "@/services/testKitsAPI";
import {
  testKitsLabConstants,
  testKitsStatusConstants,
} from "@/lib/constants/testKitsConstants";
import {
  checkAllowedValidText,
  numberAllowedTextField,
  numberAllowedTextFieldValue,
} from "@/lib/constants/regexFormats";
import { useParams, usePathname, useRouter } from "next/navigation";
import { DatePicker, DateRangePicker } from "rsuite";
import "rsuite/dist/rsuite.css";
import { toast, Toaster } from "sonner";
import ErrorMessages from "../core/ErrorMessage/ErrorMessages";
import LoadingComponent from "../core/LoadingComponent";
import { isBefore, startOfDay } from "rsuite/esm/internals/utils/date";

export const AddOrder = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [salesRepId, setSalesRepID] = useState<any>([]);
  const [facilityId, setFacilityId] = useState<any>([]);
  const [kitOrderData, setKitOderDate] = useState<any | null>({});
  const [errors, setErrors] = useState<any>({});
  const [KitItemId, setKitItemId] = useState<any>([]);
  const [labItem, setLabItem] = useState<any>();
  const [singleOrderData, setSingleOrderData] = useState<any>({
    status: "REQUESTED",
  });
  console.log(singleOrderData, "singleOrderData");
  console.log(KitItemId, "KitItemId");
  const { order_id } = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = () => {
    router.back();
  };

  const today = new Date();

  const shouldDisableDate = (date: Date) => {
    return date < today;
  };

  const getSalesRepIDs = async () => {
    try {
      const response = await getSalesRepIDsAPI();
      if (response?.status == 200 || response?.status == 201) {
        setSalesRepID(response?.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addTestKitOrder = async () => {
    setLoading(true);
    try {
      const filteredKitItems = KitItemId.map((item: any) => ({
        kitItemId: item.lab_kit_items_id,
        kitItemQty: Number(item.kitItemQty) || 0,
        kitItemUnits: item?.kitItemUnits || "",
      }));
      let body = {
        labId: singleOrderData?.labId,
        facilityId: singleOrderData?.facilityId,
        salesRepId: singleOrderData?.salesRepId,
        requestedDate: singleOrderData?.requestedDate,
        requestedBy: singleOrderData?.requestedBy,
        approvedDate: singleOrderData?.approvedDate,
        approvedBy: singleOrderData?.approvedBy,
        deliveredDate: singleOrderData?.deliveredDate,
        deliveredBy: singleOrderData?.deliveredBy,
        deliveryTrackNumber: singleOrderData?.deliveryTrackNumber,
        status: singleOrderData?.status,
        items: filteredKitItems,
      };
      const response = await addTestKitOrderAPI(body);
      if (response?.status == 200 || response?.status == 201) {
        setSalesRepID(response?.data);
        toast.success(response?.message || "Add test kit order Successfuly");
        router.push("/test-kits");
      } else if (response?.status == 422) {
        const validationerrors = response?.error_data;
        setErrors(validationerrors);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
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
      console.error(err);
    }
  };

  const getSingleKitOrder = async () => {
    try {
      const response = await getSingleKitOrderAPI(order_id);
      if (response?.status == 200 || response?.status == 201) {
        setSingleOrderData(response?.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateSingleOrder = async () => {
    setLoading(true);
    try {
      const filteredKitItems = KitItemId.map((item: any) => ({
        kitItemId: item.lab_kit_items_id,
        kitItemQty: Number(item.kitItemQty) || 0,
        kitItemUnits: item?.kitItemUnits || "",
      }));
      const body = {
        id: singleOrderData?.id,
        orderId: singleOrderData?.orderId,
        labId: singleOrderData?.labId,
        facilityId: singleOrderData?.facilityId,
        salesRepId: singleOrderData?.salesRepId,
        requestedDate: singleOrderData?.requestedDate,
        requestedBy: singleOrderData?.requestedBy,
        approvedDate: singleOrderData?.approvedDate,
        approvedBy: singleOrderData?.approvedBy,
        deliveredDate: singleOrderData?.deliveredDate,
        deliveredBy: singleOrderData?.deliveredBy,
        deliveryTrackNumber: singleOrderData?.deliveryTrackNumber,
        kitItemId: singleOrderData?.kitItemId,
        kitItemQty: singleOrderData?.kitItemQty,
        status: singleOrderData?.status,
        items: filteredKitItems,
      };
      const response = await UpdateSingleOrderAPI(order_id, body);
      if (response?.status == 200 || response?.status == 201) {
        router.back();
        toast.success(response?.message || "Update Successfully");
        const defaultLab = testKitsLabConstants?.find(
          (item: any) => item?.id == response?.data?.labId
        )?.title;
        setLabItem(defaultLab);
      } else if (response?.status == 422) {
        const validationerrors = response?.error_data;
        setErrors(validationerrors);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getTestKitItems = async () => {
    try {
      const response = await getTestKitsItemsAPI();
      if (response?.status == 200 || response?.status == 201) {
        console.log(response?.data);
        setKitItemId(response?.data);
      }
    } catch (err: any) {
      console.error(err);
    }
  };

  const onFieldsChange = (event?: any) => {
    const { name, value } = event?.target;
    if (value && checkAllowedValidText(value)) {
      setSingleOrderData((prev: any) => ({
        ...prev,
        [name]: value,
      }));
    } else {
      let temp = { ...singleOrderData };
      delete temp[name];
      setSingleOrderData(temp);
    }
  };

  //   const onFieldsChange = (event: any) => {
  //     const { name, value } = event.target;
  //     const orderValue = name === "kitItemQty"
  //         ? value.replace(/\D/g, '').slice(0, 10)
  //         : value.replace(/^\s+/, '');
  //         setSingleOrderData({
  //         ...singleOrderData,
  //         [name]: orderValue,
  //     });
  // };

  const handleLabChange = (event: any, newValue: any) => {
    setSingleOrderData((prevData: any) => ({
      ...prevData,
      labId: newValue?.id,
    }));
  };

  const handleFacilityChange = (event: any, newValue: any) => {
    setSingleOrderData((prevData: any) => ({
      ...prevData,
      facilityId: newValue?.facility_id,
    }));
  };

  const handleSaledRepChange = (event: any, newValue: any) => {
    setSingleOrderData((prevData: any) => ({
      ...prevData,
      salesRepId: newValue?.id,
    }));
  };

  const handleKitItemChange = (event: any, newValue: any) => {
    setSingleOrderData((prevData: any) => ({
      ...prevData,
      kitItemId: newValue?.lab_kit_items_id,
    }));
  };

  const handleStatus = (event: any, newValue: any) => {
    setErrors([]);
    setSingleOrderData({});
    setSingleOrderData((prevData: any) => ({
      ...prevData,
      status: newValue?.value,
    }));
  };

  const midIndex = Math.ceil(KitItemId.length / 2);
  const firstHalf = KitItemId.slice(0, midIndex);
  const secondHalf = KitItemId.slice(midIndex);
  console.log(firstHalf, "firstHalf");
  console.log(secondHalf, "secondHalf");

  // const handleInputChange = (name: string, index: number, value: string) => {
  //   if (name == "kitItemQty") {
  //     const newValue = value.replace(/[^0-9]/g, ""); // Ensure only numeric characters
  //     setKitItemId((prevItems: any) =>
  //       prevItems.map((item: any, i: number) =>
  //         i === index ? { ...item, [name]: newValue } : item
  //       )
  //     );
  //   } else {
  //     const newValue = value.replace(/^\s+/, ""); // Ensure only numeric characters
  //     setKitItemId((prevItems: any) =>
  //       prevItems.map((item: any, i: number) =>
  //         i === index ? { ...item, [name]: newValue } : item
  //       )
  //     );
  //   }
  // };
  const handleInputChange = (
    name: string,
    index: number,
    value: string,
    isSecondHalf: boolean
  ) => {
    const actualIndex = isSecondHalf ? index + firstHalf.length : index; // Adjust index for the second half

    if (name === "kitItemQty") {
      const newValue = value.replace(/[^0-9]/g, ""); // Ensure only numeric characters
      setKitItemId((prevItems: any) =>
        prevItems.map((item: any, i: number) =>
          i === actualIndex ? { ...item, [name]: newValue } : item
        )
      );
    } else {
      const newValue = value.replace(/^\s+/, ""); // Trim leading whitespace
      setKitItemId((prevItems: any) =>
        prevItems.map((item: any, i: number) =>
          i === actualIndex ? { ...item, [name]: newValue } : item
        )
      );
    }
  };

  useEffect(() => {
    getSalesRepIDs();
    getTestKitItems();
    getAllFacilityIDs();
    if (pathname.includes("/test-kits/update-order")) {
      getSingleKitOrder();
    }
  }, []);

  const selectedLab = testKitsLabConstants?.find(
    (item: any) => item?.id === singleOrderData?.labId
  );
  const selectedFacility = facilityId?.find(
    (item: any) => item?.facility_id === singleOrderData?.facilityId
  );
  const selectedSalesRep = salesRepId?.find(
    (item: any) => item?.id === singleOrderData?.salesRepId
  );
  const selectedKitItem = KitItemId?.find(
    (item: any) => item?.lab_kit_items_id === singleOrderData?.kitItemId
  );
  const selectedStatus = testKitsStatusConstants?.find(
    (item: any) => item?.value === singleOrderData?.status
  );

  return (
    <Container maxWidth="lg">
      <div id="addOrder">
        <div className="header">
          {/* <Button variant="contained" color="primary" onClick={handleClick}>
      Back
    </Button> */}
          <div
            onClick={handleClick}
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
            {pathname?.includes("/test-kits/update-order")
              ? "Update Order"
              : "Add New Order"}
          </Typography>
        </div>

        <Box>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              <label>
                Select Status<span style={{ color: "red" }}>*</span>
              </label>
              <Autocomplete
                className="defaultAutoComplete"
                disablePortal
                id="combo-box-demo"
                options={
                  testKitsStatusConstants?.length ? testKitsStatusConstants : []
                }
                getOptionLabel={(option: any) => option.title}
                // disabled={!order_id}
                onChange={handleStatus}
                onFocus={getSalesRepIDs}
                value={selectedStatus || null}
                style={{ width: "100%" }}
                renderInput={(params) => (
                  <TextField {...params} placeholder="Select Status" />
                )}
              />
              {singleOrderData?.status ? (
                ""
              ) : (
                <p style={{ color: "red", fontSize: "12px" }}>
                  {" "}
                  {errors?.status}
                </p>
              )}
            </Grid>
            {singleOrderData?.status === "REQUESTED" ? (
              <>
                <Grid item xs={4}>
                  <label>
                    Select Lab<span style={{ color: "red" }}>*</span>
                  </label>
                  <Autocomplete
                    className="defaultAutoComplete"
                    disablePortal
                    id="combo-box-demo"
                    options={
                      testKitsLabConstants?.length ? testKitsLabConstants : []
                    }
                    getOptionLabel={(option: any) => option.title}
                    onChange={handleLabChange}
                    style={{ width: "100%" }}
                    value={selectedLab || null}
                    renderInput={(params) => (
                      <TextField {...params} placeholder="Select lab" />
                    )}
                  />
                  {singleOrderData?.labId ? (
                    ""
                  ) : (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {" "}
                      {errors?.labId}
                    </p>
                  )}
                </Grid>
                <Grid item xs={4}>
                  <label>
                    Select Facility<span style={{ color: "red" }}>*</span>
                  </label>
                  <Autocomplete
                    className="defaultAutoComplete"
                    disablePortal
                    id="combo-box-demo"
                    options={facilityId ? facilityId : []}
                    getOptionLabel={(option: any) => option.facility_name}
                    onChange={handleFacilityChange}
                    onFocus={getAllFacilityIDs}
                    value={selectedFacility || null}
                    style={{ width: "100%" }}
                    renderInput={(params) => (
                      <TextField {...params} placeholder="Select Facility" />
                    )}
                  />
                  {singleOrderData?.facilityId ? (
                    ""
                  ) : (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {" "}
                      {errors?.facilityId}
                    </p>
                  )}
                </Grid>
                <Grid item xs={4}>
                  <label>
                    Select SalesRep<span style={{ color: "red" }}>*</span>
                  </label>
                  <Autocomplete
                    className="defaultAutoComplete"
                    disablePortal
                    id="combo-box-demo"
                    options={salesRepId?.length ? salesRepId : []}
                    getOptionLabel={(option: any) => option.name}
                    onChange={handleSaledRepChange}
                    onFocus={getSalesRepIDs}
                    value={selectedSalesRep || null}
                    style={{ width: "100%" }}
                    renderInput={(params) => (
                      <TextField {...params} placeholder="Select SalesRep" />
                    )}
                  />
                  {singleOrderData?.salesRepId ? (
                    ""
                  ) : (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {" "}
                      {errors?.salesRepId}
                    </p>
                  )}
                </Grid>
                <Grid item xs={4}>
                  <label>
                    Select Requested Date<span style={{ color: "red" }}>*</span>
                  </label>
                  <DatePicker
                    style={{ width: "100%" }}
                    defaultValue={new Date()}
                    shouldDisableDate={(date) =>
                      isBefore(startOfDay(date), startOfDay(new Date()))
                    }
                    className="defaultTextField"
                    placeholder="Select Requested Date"
                    value={
                      singleOrderData?.requestedDate
                        ? new Date(singleOrderData.requestedDate)
                        : null
                    }
                    onChange={(date: Date | null) =>
                      onFieldsChange({
                        target: {
                          name: "requestedDate",
                          value: date,
                        },
                      })
                    }
                    format="dd/MM/yyyy"
                  />

                  {singleOrderData?.requestedDate ? (
                    ""
                  ) : (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {" "}
                      {errors?.requestedDate}
                    </p>
                  )}
                </Grid>
                <Grid item xs={4}>
                  <label>
                    Requested By<span style={{ color: "red" }}>*</span>
                  </label>
                  <TextField
                    className="defaultTextField "
                    placeholder="Enter Requested By"
                    name="requestedBy"
                    value={singleOrderData.requestedBy || ""}
                    onChange={onFieldsChange}
                    onInput={numberAllowedTextField}
                    fullWidth
                  />
                  {singleOrderData?.requestedBy ? (
                    ""
                  ) : (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {" "}
                      {errors?.requestedBy}
                    </p>
                  )}
                </Grid>
              </>
            ) : (
              ""
            )}
            {singleOrderData?.status === "APPROVED" ? (
              <>
                <Grid item xs={4}>
                  {/* {pathname?.includes("/test-kits/update-order") ? (
                    <> */}
                  <label>
                    Approved Date<span style={{ color: "red" }}>*</span>
                  </label>
                  <DatePicker
                    style={{ width: "100%" }}
                    className="defaultTextField"
                    placeholder="Approved Date"
                    shouldDisableDate={(date) =>
                      isBefore(startOfDay(date), startOfDay(new Date()))
                    }
                    value={
                      singleOrderData?.approvedDate
                        ? new Date(singleOrderData.approvedDate)
                        : null
                    }
                    onChange={(date: Date | null) =>
                      onFieldsChange({
                        target: {
                          name: "approvedDate",
                          value: date,
                        },
                      })
                    }
                    format="dd/MM/yyyy"
                  />
                  {singleOrderData?.approvedDate ? (
                    ""
                  ) : (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {" "}
                      {errors?.approvedDate}
                    </p>
                  )}
                  {/* </>
                  ) : (
                    ""
                  )} */}
                </Grid>
                <Grid item xs={4}>
                  {/* {pathname?.includes("/test-kits/update-order") ? (
                    <> */}
                  <label>
                    Approved By<span style={{ color: "red" }}>*</span>
                  </label>
                  <TextField
                    className="defaultTextField"
                    placeholder="Enter Approved By"
                    name="approvedBy"
                    value={singleOrderData.approvedBy}
                    onChange={onFieldsChange}
                    onInput={numberAllowedTextFieldValue}
                    fullWidth
                  />
                  {singleOrderData?.approvedBy ? (
                    ""
                  ) : (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {" "}
                      {errors?.approvedBy}
                    </p>
                  )}
                  {/* </>
                  ) : (
                    ""
                  )} */}
                </Grid>
              </>
            ) : (
              ""
            )}

            {singleOrderData?.status === "DELIVERED" ? (
              <>
                <Grid item xs={4}>
                  {/* {pathname?.includes("/test-kits/update-order") ? (
                    <> */}
                  <label>
                    Delivered Date<span style={{ color: "red" }}>*</span>
                  </label>
                  <DatePicker
                    style={{ width: "100%" }}
                    className="defaultTextField"
                    placeholder="Delivered Date"
                    name="deliveredDate"
                    shouldDisableDate={(date) =>
                      isBefore(startOfDay(date), startOfDay(new Date()))
                    }
                    value={
                      singleOrderData?.deliveredDate
                        ? new Date(singleOrderData.deliveredDate)
                        : null
                    }
                    onChange={(date: Date | null) =>
                      onFieldsChange({
                        target: {
                          name: "deliveredDate",
                          value: date,
                        },
                      })
                    }
                    format="dd/MM/yyyy"
                  />
                  {singleOrderData?.deliveredDate ? (
                    ""
                  ) : (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {" "}
                      {errors?.deliveredDate}
                    </p>
                  )}
                  {/* </>
                  ) : (
                    ""
                  )} */}
                </Grid>
                <Grid item xs={4}>
                  {/* {pathname?.includes("/test-kits/update-order") ? ( */}
                  <>
                    <label>
                      Delivered By<span style={{ color: "red" }}>*</span>
                    </label>
                    <TextField
                      className="defaultTextField"
                      placeholder="Enter Delivered By"
                      name="deliveredBy"
                      value={singleOrderData.deliveredBy}
                      onChange={onFieldsChange}
                      onInput={numberAllowedTextFieldValue}
                      fullWidth
                    />
                    {singleOrderData?.deliveredBy ? (
                      ""
                    ) : (
                      <p style={{ color: "red", fontSize: "12px" }}>
                        {" "}
                        {errors?.deliveredBy}
                      </p>
                    )}
                  </>
                  {/* ) : (
                    ""
                  )} */}
                </Grid>
                <Grid item xs={4}>
                  {/* {pathname?.includes("/test-kits/update-order") ? ( */}
                  <>
                    <label>
                      Delivery Track Number
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <TextField
                      className="defaultTextField"
                      placeholder="Enter Delivery Track Number"
                      name="deliveryTrackNumber"
                      value={singleOrderData.deliveryTrackNumber || ""}
                      onChange={onFieldsChange}
                      onInput={numberAllowedTextFieldValue}
                      fullWidth
                    />
                    {singleOrderData?.deliveryTrackNumber ? (
                      ""
                    ) : (
                      <p style={{ color: "red", fontSize: "12px" }}>
                        {" "}
                        {errors?.deliveryTrackNumber}
                      </p>
                    )}
                  </>
                  {/* ) : (
                    ""
                  )} */}
                </Grid>
              </>
            ) : (
              ""
            )}
            {/* <Grid container spacing={2}>
              <Grid item xs={6}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "orange", color: "white" }}>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        ITEM
                      </th>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        QTYNEEDED
                      </th>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        Units
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {firstHalf?.map((item: any, index: any) => {
                      const kitItem = singleOrderData?.kitItems?.find(
                        (kitItem: any) =>
                          kitItem?.kitItemId === item?.lab_kit_items_id
                      );
                      return (
                        <tr key={index}>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            {item.lab_kit_items_name}
                          </td>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            <TextField
                              variant="outlined"
                              fullWidth
                              placeholder="Enter Quantity"
                              name="kitItemQty"
                              value={
                                kitItem ? kitItem.kitItemQty : item.kitItemQty
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  e.target.name,
                                  index,
                                  e.target.value
                                )
                              }
                              inputProps={{
                                inputMode: "numeric",
                                pattern: "[0-9]*",
                              }}
                            />
                          </td>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            <TextField
                              variant="outlined"
                              fullWidth
                              placeholder="Enter Units"
                              name="kitItemUnits"
                              value={
                                kitItem
                                  ? kitItem.kitItemUnits
                                  : item.kitItemUnits
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  e.target.name,
                                  index,
                                  e.target.value
                                )
                              }
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Grid>
              <Grid item xs={6}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "orange", color: "white" }}>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        ITEM
                      </th>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        QTYNEEDED
                      </th>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        Units
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {secondHalf?.map((item: any, index: any) => {
                      const kitItem = singleOrderData?.kitItems?.find(
                        (kitItem: any) =>
                          kitItem?.kitItemId === item?.lab_kit_items_id
                      );
                      return (
                        <tr key={index}>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            {item.lab_kit_items_name}
                          </td>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            <TextField
                              variant="outlined"
                              fullWidth
                              placeholder="Enter Quantity"
                              name="kitItemQty"
                              value={
                                kitItem ? kitItem.kitItemQty : item.kitItemQty
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  e.target.name,
                                  index,
                                  e.target.value
                                )
                              }
                              inputProps={{
                                inputMode: "numeric",
                                pattern: "[0-9]*",
                              }}
                            />
                          </td>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            <TextField
                              variant="outlined"
                              fullWidth
                              placeholder="Enter Units"
                              name="kitItemUnits"
                              value={
                                kitItem
                                  ? kitItem.kitItemUnits
                                  : item.kitItemUnits
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  e.target.name,
                                  index,
                                  e.target.value
                                )
                              }
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Grid>
            </Grid> */}
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "orange", color: "white" }}>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        ITEM
                      </th>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        QTYNEEDED
                      </th>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        Units
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {firstHalf?.map((item: any, index: number) => {
                      const kitItem = singleOrderData?.kitItems?.find(
                        (kitItem: any) =>
                          kitItem?.kitItemId === item?.lab_kit_items_id
                      );
                      return (
                        <tr key={index}>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            {item.lab_kit_items_name}
                          </td>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            <TextField
                              variant="outlined"
                              fullWidth
                              placeholder="Enter Quantity"
                              name="kitItemQty"
                              value={
                                kitItem ? kitItem.kitItemQty : item.kitItemQty
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  e.target.name,
                                  index,
                                  e.target.value,
                                  false
                                )
                              }
                              inputProps={{
                                inputMode: "numeric",
                                pattern: "[0-9]*",
                              }}
                            />
                          </td>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            <TextField
                              variant="outlined"
                              fullWidth
                              placeholder="Enter Units"
                              name="kitItemUnits"
                              value={
                                kitItem
                                  ? kitItem.kitItemUnits
                                  : item.kitItemUnits
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  e.target.name,
                                  index,
                                  e.target.value,
                                  false
                                )
                              }
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Grid>

              <Grid item xs={6}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "orange", color: "white" }}>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        ITEM
                      </th>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        QTYNEEDED
                      </th>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        Units
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {secondHalf?.map((item: any, index: number) => {
                      const kitItem = singleOrderData?.kitItems?.find(
                        (kitItem: any) =>
                          kitItem?.kitItemId === item?.lab_kit_items_id
                      );
                      return (
                        <tr key={index}>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            {item.lab_kit_items_name}
                          </td>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            <TextField
                              variant="outlined"
                              fullWidth
                              placeholder="Enter Quantity"
                              name="kitItemQty"
                              value={
                                kitItem ? kitItem.kitItemQty : item.kitItemQty
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  e.target.name,
                                  index,
                                  e.target.value,
                                  true
                                )
                              }
                              inputProps={{
                                inputMode: "numeric",
                                pattern: "[0-9]*",
                              }}
                            />
                          </td>
                          <td
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                            }}
                          >
                            <TextField
                              variant="outlined"
                              fullWidth
                              placeholder="Enter Units"
                              name="kitItemUnits"
                              value={
                                kitItem
                                  ? kitItem.kitItemUnits
                                  : item.kitItemUnits
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  e.target.name,
                                  index,
                                  e.target.value,
                                  true
                                )
                              }
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Grid>
            </Grid>
          </Grid>
          <div className="btnBlock">
            <Button
              className="submitBtn"
              variant="contained"
              color="primary"
              onClick={() => {
                pathname?.includes("/test-kits/update-order")
                  ? updateSingleOrder()
                  : addTestKitOrder();
              }}
            >
              Submit
            </Button>
          </div>

          <LoadingComponent loading={loading} />
        </Box>
        <ErrorMessages keyname="key" errorMessages={errors} />
        <Toaster closeButton richColors position="top-right" />
      </div>
    </Container>
  );
};
