import { Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import Image from "next/image";

const UpdateKitItemsDialoge=({
    kitItemsDialogOpen,
    handleKitItemsOpen,
    handleKitItemsClose,
    updateKitItemId,
    name,
    setName,
    uploading
}:any)=>{
    return(
        <Dialog
        className="defaultPopup"
        onClose={handleKitItemsOpen}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        open={kitItemsDialogOpen}        
      >

        <DialogTitle className="popupHeader">
         <div style={{display:"flex"}}>
          <h3 className="heading">UPDATE KIT ITEMS</h3>
          <IconButton
            aria-label="close"
            onClick={handleKitItemsClose}
            sx={{
              padding: "0",
              ":hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            <Image
              alt="image"
              width={24}
              height={24}
              src="/actions/close-icon.svg"
            />
          </IconButton>
          </div>
        </DialogTitle>
        <DialogContent className="popupBody">

           <TextField
            placeholder="Enter Notes"
            value={name}
            onChange={(e) => setName(e.target.value)}
            minRows={3}
            sx={{
              "&.MuiTextField-root": {
                width: "100%",
              },
            }}
          />
        </DialogContent>
        <DialogActions className="popupFooter">
          <Button className="defaultBtn" autoFocus onClick={handleKitItemsClose}>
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
                  <CircularProgress size={"1.5rem"} sx={{ color: "#fff" }} />
                )
              : "Update"}
          </Button>
        </DialogActions>
      </Dialog>
    );
}
export default UpdateKitItemsDialoge;
