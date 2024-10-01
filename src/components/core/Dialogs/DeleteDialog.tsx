import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { CircularProgress } from "@mui/material";
import Image from "next/image";
import IconButton from "@mui/material/IconButton";

export const DeleteDialog = ({ open, handleClose, OnOKClick ,label,uploading}: any) => {
  return (
    <React.Fragment>
      <Dialog
            className="defaultPopup deletePopup"
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle className="popupHeader" id="alert-dialog-title"> 
          <h3 className="heading">Warning</h3>
        <IconButton
          aria-label="close"
          onClick={handleClose}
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
          <Button        className="defaultBtn " onClick={handleClose}>Cancel</Button>
          <Button       className="defaultBtn addPlayor"  onClick={OnOKClick} autoFocus>
          {uploading ? <CircularProgress size={24} /> : "OK"} 
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
};
