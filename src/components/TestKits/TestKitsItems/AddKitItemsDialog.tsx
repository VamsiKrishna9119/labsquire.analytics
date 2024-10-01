import { Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import Image from "next/image";

const AddKitItemDialog=({
    addKitItemDialogOpen,
    handleAddKitItemsClose,
    addKitItems,
    name,
    setName,
    errors,
    setErrors,
    uploading
}:any)=>{

    const regexPattern =  /^\S/;
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (regexPattern.test(value) || value === '') {
            setName(value);
        }
    };

    return(
        <Dialog
        className="defaultPopup"
        onClose={() => {
          handleAddKitItemsClose();
          setErrors(null);
          }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        open={addKitItemDialogOpen}        
      >
        <DialogTitle className="popupHeader">
      
          <h3 className="heading">ADD KIT ITEMS</h3>
          <IconButton
            aria-label="close"
            onClick={() => {
              handleAddKitItemsClose();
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
            placeholder="Enter Kit Item Name"
            onChange={handleInputChange}
            value={name ||''}
            minRows={3}
            sx={{
              "&.MuiTextField-root": {
                width: "100%",
              },
            }}
          />
         {name ? "":<p style={{ color: 'red',fontSize:"12px",}}> {errors?.name}</p>}
        </DialogContent>
        <DialogActions className="popupFooter">
          <Button className="defaultBtn" autoFocus onClick={() => {
            handleAddKitItemsClose();
            setErrors(null);
            }}>
            Cancel
          </Button>
          <Button
            className="defaultBtn addPlayor"
            autoFocus
            onClick={() => {
              if (!uploading) {
             addKitItems()
              }
            }}
            sx={{ "&.Mui-disabled": { color: "#B2BABB" } }}
          >
            {uploading
              ? uploading && (
                  <CircularProgress size={"1.5rem"} sx={{ color: "#000000" }} />
                )
              : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    );
}
export default AddKitItemDialog;
