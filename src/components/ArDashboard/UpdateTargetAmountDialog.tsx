import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useState } from "react";
import { TextField } from "@mui/material";
import { checkNumbersOrnot } from "@/lib/helpers/apiHelpers";

export const UpdateTargetAmount = ({
  open,
  handleClose,
  updateTargetAmount,
  onTargetAountChange,
  errors,
}: any) => {
  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Update Targets"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Make sure before Updating.<br></br>
            <br></br>
          </DialogContentText>
          <TextField
            id="standard-basic"
            label="Targe Amout"
            variant="outlined"
            onChange={onTargetAountChange}
            onInput={checkNumbersOrnot}
          />
          <p style={{ color: "red" }}>{errors}</p>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={updateTargetAmount} autoFocus>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
};
