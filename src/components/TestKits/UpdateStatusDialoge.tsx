
import { Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import { DatePicker } from "rsuite";


const UpdateStatusDialoge=({
    statusDialogOpen,
    handleStatusOpen,
    handleStatusClose,
    handleNotes,
    updateIdByStatus,
    uploading
}:any)=>{
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const handleDateChange = (date: Date | null) => {
        setSelectedDate(date);
      };

    return(
        <Dialog
        className="defaultPopup"
        onClose={handleStatusOpen}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        open={statusDialogOpen}  
      >
        <DialogTitle className="popupHeader">
          <div style={{display:"flex"}}>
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
              src="/actions/close-icon.svg"
            />
          </IconButton>
          </div>
        </DialogTitle>
        <DialogContent className="popupBody">
        
        <DatePicker
          placeholder="Select Date"
          format="MM-dd-yyyy"
        />

        <TextField
            placeholder="Enter Notes"
            onChange={handleNotes}
            multiline
            minRows={3}
            sx={{
              "&.MuiTextField-root": {
                width: "100%",
              },
            }}
          />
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
