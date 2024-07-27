import { Autocomplete, Button, Menu, MenuItem, TextField } from "@mui/material";
import PatientResultsExport from "./PatientResultsExport";
import ReactDOMServer from "react-dom/server";
import { exportPatientResultsTable } from "@/lib/helpers/exportsHelpers";
import { useState } from "react";

const BloodResultsFilters = ({
  sortedPatientNames,
  selectedPatient,
  setSelectedPatient,
  patientDetails,
  getPatientResults,
  patientResultsData,
}: any) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const downloadAsPdf = async () => {
    const downloadRefElement = "C";
    //   <PatientResultsExport
    //     patientResultsData={patientResultsData}
    //     handleGraphClick={handleGraphClick}
    //     setPatientSingleRowData={setPatientSingleRowData}
    //     patientsData={patientsData}
    //     getGraphValuesData={getGraphValuesData}
    //   />

    const htmlString = ReactDOMServer.renderToString(downloadRefElement);

    print(htmlString);
  };

  const print = (htmlString: string) => {
    const printWindow: any = window.open("", "blank");

    if (!printWindow) {
      console.error("Failed to open the window.");
      return;
    }

    if (!printWindow.document) {
      console.error("The document property of the window is undefined.");
      return;
    }

    try {
      printWindow.document.write(htmlString);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.focus(); // necessary for IE >= 10*/
        printWindow.print();
        printWindow.close();
      }, 100);
    } catch (error) {
      console.error("An error occurred while writing to the document:", error);
    }
  };

  return (
    <div className="navActionsBlock">
      <Autocomplete
        className="defaultAutoComplete"
        options={sortedPatientNames}
        value={selectedPatient}
        onChange={(event, newValue) => {
          setSelectedPatient(newValue);
          getPatientResults({
            result_name: newValue,
            patient_id: patientDetails?.patient_id,
          });
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder="Select Result Code"
            variant="outlined"
          />
        )}
        style={{ width: 300 }}
      />
      <Button
        className="bacKBtn"
        variant="contained"
        onClick={handleMenuClick}
        style={{ textTransform: "capitalize", minHeight: "28px" }}
        disabled={Object?.keys(patientResultsData)?.length > 0 ? false : true}
      >
        Export
      </Button>

      <Menu
        id="export-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
      >
        <MenuItem
          onClick={() => {
            handleMenuClose();
            downloadAsPdf();
          }}
        >
          Export as PDF
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleMenuClose();
            exportPatientResultsTable(patientResultsData);
          }}
        >
          Export as Excel
        </MenuItem>
      </Menu>
    </div>
  );
};
export default BloodResultsFilters;
