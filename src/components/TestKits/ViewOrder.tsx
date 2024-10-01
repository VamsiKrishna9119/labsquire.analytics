"use client";
import { testKitsLabConstants } from "@/lib/constants/testKitsConstants";
import { getSingleViewOrderIdAPI } from "@/services/testKitsAPI";
import { ArrowBack } from "@mui/icons-material";
import { Box, Container, Grid, Typography } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import LoadingComponent from "../core/LoadingComponent";

const ViewOrder = () => {
  const { order_id } = useParams();
  const [viewOrder, setViewOrder] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    router.back();
  };

  const getSingleViewOrder = async () => {
    setLoading(true);
    try {
      const response = await getSingleViewOrderIdAPI(order_id);
      if (response?.status == 200 || response?.status == 201) {
        setViewOrder(response?.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const midIndex = Math.ceil(viewOrder?.kitItems?.length / 2);
  const firstHalf = viewOrder?.kitItems?.slice(0, midIndex);
  const secondHalf = viewOrder?.kitItems?.slice(midIndex);

  useEffect(() => {
    getSingleViewOrder();
  }, []);

  return (
    <Container maxWidth="lg">
      <div id="View order">
        <div className="header">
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
          ></Typography>
        </div>
        <Box>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              <label>
                Select Lab<span style={{ color: "red" }}></span>
              </label>
              <p>
                {
                  testKitsLabConstants?.find(
                    (item: any) => item?.id == viewOrder?.labId
                  )?.title
                }
              </p>
            </Grid>
            <Grid item xs={4}>
              <label>
                Facility<span style={{ color: "red" }}></span>
              </label>
              <p>{viewOrder.facilityId}</p>
            </Grid>
            <Grid item xs={4}>
              <label>
                Select SalesRep<span style={{ color: "red" }}></span>
              </label>
              <p>{viewOrder.salesRepId}</p>
            </Grid>
            <Grid item xs={4}>
              <label>
                Status<span style={{ color: "red" }}></span>
              </label>
              <p>{viewOrder.status}</p>
            </Grid>
            <Grid item xs={4}>
              <label>
                Select Requested Date<span style={{ color: "red" }}></span>
              </label>
              <p>{viewOrder.requestedDate}</p>
            </Grid>
            <Grid item xs={4}>
              <label>Requested By</label>
              <p>{viewOrder.requestedBy}</p>
            </Grid>
            {viewOrder?.status === "APPROVED" ||
            viewOrder?.status === "DELIVERED" ? (
              <>
                <Grid item xs={4}>
                  <label>Approved Date</label>
                  <p>{viewOrder.approvedDate}</p>
                </Grid>
                <Grid item xs={4}>
                  <label>Approved By</label>
                  <p>{viewOrder.approvedBy}</p>
                </Grid>
              </>
            ) : (
              ""
            )}
            {viewOrder?.status === "DELIVERED" ? (
              <>
                <Grid item xs={4}>
                  <label>Delivered Date</label>
                  <p>{viewOrder.deliveredDate}</p>
                </Grid>
                <Grid item xs={4}>
                  <label>Delivered By</label>
                  <p>{viewOrder.deliveredBy}</p>
                </Grid>
                <Grid item xs={4}>
                  <label>Delivery Track Number</label>
                  <p>{viewOrder.deliveryTrackNumber}</p>
                </Grid>
              </>
            ) : (
              ""
            )}
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "orange", color: "white" }}>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        Kit Item Name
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
                    {firstHalf?.map((item: any, index: number) => (
                      <tr key={index}>
                        <td
                          style={{ border: "1px solid black", padding: "8px" }}
                        >
                          <p>{item.kitItemName ? item.kitItemName : "--"}</p>
                        </td>
                        <td
                          style={{ border: "1px solid black", padding: "8px" }}
                        >
                          <p>{item?.kitItemQty ? item?.kitItemQty : "--"}</p>
                        </td>
                        <td
                          style={{ border: "1px solid black", padding: "8px" }}
                        >
                          <p>{item.kitItemUnits ? item.kitItemUnits : "--"}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Grid>
              <Grid item xs={6}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "orange", color: "white" }}>
                      <th style={{ border: "1px solid black", padding: "8px" }}>
                        Kit Item Name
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
                    {secondHalf?.map((item: any, index: number) => (
                      <tr key={index}>
                        <td
                          style={{ border: "1px solid black", padding: "8px" }}
                        >
                          <p>{item.kitItemName ? item.kitItemName : "--"}</p>
                        </td>
                        <td
                          style={{ border: "1px solid black", padding: "8px" }}
                        >
                          <p>{item?.kitItemQty ? item?.kitItemQty : "--"}</p>
                        </td>
                        <td
                          style={{ border: "1px solid black", padding: "8px" }}
                        >
                          <p>{item.kitItemUnits ? item.kitItemUnits : "--"}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Grid>
            </Grid>
          </Grid>
        </Box>
        <LoadingComponent loading={loading} />
      </div>
    </Container>
  );
};
export default ViewOrder;
