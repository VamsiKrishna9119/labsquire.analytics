import { Button, TextField } from "@mui/material";
import { useRouter } from "next/navigation";

export const TestKitsFilter = ({
  setOrderID,
  getAllTestKits,
  orderID,
  getAllTestOrdersExport,
}: any) => {
  const router=useRouter()
  const handelOrderIDChange = async (event: any) => {
    const order_id = event?.target?.value;
    setOrderID(order_id);
    await getAllTestKits({ page: 1, search_string: order_id });
  };
  return (
    <div>
      <TextField
        id="outlined-basic"
        label="Outlined"
        variant="outlined"
        onChange={handelOrderIDChange}
        type="search"
        value={orderID}
      />
      <Button
              onClick={() => {
                router.push(`/test-kits/add-order`);
              }}
            >
              Add Order
            </Button>
      <Button  onClick={()=>{router.push(`/test-kit-items`)}}>
        Test Kit Items
      </Button>
      <Button onClick={()=>{getAllTestOrdersExport()}}>Export </Button>
    </div>
  );
};
