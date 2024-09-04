
import { Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, TextField } from "@mui/material";
import Image from "next/image";
import { DatePicker } from "rsuite";

const UpdateStatusDialoge=({
    statusDialogOpen,
    handleStatusOpen,
    handleStatusClose,
    label,
    updateIdByStatus,
    uploading
}:any)=>{
  
    return(
        <Dialog
        className="defaultPopup deletePopup"
        onClose={handleStatusOpen}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        open={statusDialogOpen}  
      >
        <DialogTitle className="popupHeader">
      
          <h3 className="heading">UPDATE STATUS</h3>
          <IconButton
            aria-label="close"
            onClick={handleStatusClose}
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
              src="/close-icon.svg"
            />
          </IconButton>
      
        </DialogTitle>
        <DialogContent className="popupBody">
        <DialogContentText id="alert-dialog-description">
    
            <p style={{ margin: "0", fontSize: "14px" }}>{label}</p> 
          </DialogContentText>
        </DialogContent>
        <DialogActions className="popupFooter">
          <Button className="defaultBtn" autoFocus onClick={handleStatusClose}>
            Cancel
          </Button>
          <Button
            className="defaultBtn addPlayor"
            autoFocus
            onClick={() => {
              if (!uploading) {
                updateIdByStatus();
              }
            }}
            sx={{ "&.Mui-disabled": { color: "#B2BABB" } }}
          >
            {uploading
              ? uploading && (
                  <CircularProgress size={"1.5rem"} sx={{ color: "#fff" }} />
                )
              : "Submit"}
          </Button>
        </DialogActions>
      </Dialog>
    );
}
export default UpdateStatusDialoge;
