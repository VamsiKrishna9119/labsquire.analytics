import { Button, Grid, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import ExportButton from "../core/ExportButton/ExportButton";


export const TestKitsFilter = ({
  setOrderID,
  getAllTestKits,
  orderID,
  getAllTestOrdersExport,
}: any) => {
  const router = useRouter();
  const handelOrderIDChange = async (event: any) => {
    const order_id = event?.target?.value;
    setOrderID(order_id);
    await getAllTestKits({ page: 1, search_string: order_id });
  };
  return (
    <div className="tableFiltersContainer">
      <Grid container alignItems="center">
        <Grid item xs={3}>
          <h4>Test Kits Orders</h4>
        </Grid>
        <Grid item xs={9}>
          <ul className="filterLists">
            <li className="eachFilterLists">
              <TextField
                className="formItemInput"
                id="outlined-basic"
                placeholder="OrderID"
                variant="outlined"
                onChange={handelOrderIDChange}
                type="search"
                value={orderID}
              />
            </li>
            <li className="eachFilterLists">
              <Button 
             className="defaultBtn itemBtn"
                onClick={() => {
                  router.push(`/test-kits/add-order`);
                }}
              >
                Add Order
              </Button>
            </li>
            <li className="eachFilterLists">
              <Button
              className="defaultBtn "
                onClick={() => {
                  router.push(`/test-kit-items`);
                }}
              >
                Test Kit Items
              </Button>
            </li>
            <li className="eachFilterLists">
              {/* <Button
               className="exportButton"
                onClick={() => {
                  getAllTestOrdersExport();
                }}
              >
                Export{" "}
              </Button> */}
              <ExportButton
                  onClick={() => {
                    getAllTestOrdersExport();
                  }}
             
              />
            </li>
          </ul>
        </Grid>
      </Grid>
    </div>
  );
};
