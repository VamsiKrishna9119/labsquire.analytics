import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { CircularProgress } from "@mui/material";

export const DeleteDialog = ({ open, handleClose, OnOKClick ,label,uploading}: any) => {
  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Wanrnig"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {label}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={OnOKClick} autoFocus>
          {uploading ? <CircularProgress size={24} /> : "OK"} 
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
};
