import { Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import Image from "next/image";

const UpdateKitItemsDialoge=({
    kitItemsDialogOpen,
    handleKitItemsOpen,
    handleKitItemsClose,
    updateKitItemId,
    name,
    setName,
    uploading,
    errors,
    setErrors
}:any)=>{

  const handleChange = (event:any) => {
    setName(event.target.value);
  };
    return(
        <Dialog
        className="defaultPopup"
        onClose={() => {
          handleKitItemsClose();
          setErrors(null);
          }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        open={kitItemsDialogOpen}        
      >
        <DialogTitle className="popupHeader">
          <h3 className="heading">UPDATE KIT ITEMS</h3>
          <IconButton
            aria-label="close"
            onClick={() => {
              handleKitItemsClose();
              setErrors(null);
              }}
            sx={{
              padding: "0",
              ":hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            <div style={{marginLeft: "60px"}}>
            <Image
              alt="image"
              width={24}
              height={24}
              src="/close-image.svg"
            />
            </div>
          </IconButton>

        </DialogTitle>
        <DialogContent className="popupBody">

           <TextField
           className="defaultTextField"
            placeholder="Enter Notes"
            onChange={handleChange}
            value={name ||''}
            minRows={3}
            sx={{
              "&.MuiTextField-root": {
                width: "100%",
              },
            }}
          />
       {errors?.name ? <p style={{ color: 'red',fontSize:"12px",}}> {errors?.name}</p>:""}
        </DialogContent>
        <DialogActions className="popupFooter">
          <Button className="defaultBtn" autoFocus onClick={() => {
            handleKitItemsClose();
            setErrors(null);
            }}>
            Cancel
          </Button>
          <Button
            className="defaultBtn addPlayor"
            autoFocus
            onClick={() => {
              if (!uploading) {
                updateKitItemId();
              }
            }}
            sx={{ "&.Mui-disabled": { color: "#B2BABB" } }}
          >
            {uploading
              ? uploading && (
                  <CircularProgress size={"1.5rem"} sx={{ color: "#000000" }} />
                )
              : "Update"}
          </Button>
        </DialogActions>
      </Dialog>
    );
}
export default UpdateKitItemsDialoge;
