import { patientResultsOptions } from "@/lib/constants/filterOptions";
import datePipe from "@/lib/Pipes/datePipe";
import { Autocomplete, Button, TextField } from "@mui/material";
import Image from "next/image";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

const ResultsNavBar = ({
  patientsData,
  setPatientsDetailsDialog,
  searchParams,
}: any) => {
  const { id } = useParams();
  const router = useRouter();
  const parmas = useSearchParams();
  const pathName = usePathname();

  const handleOnChange = (_: any, newvalue: any) => {
    if (newvalue) {
      router.replace(newvalue?.value);
    }
  };
  return (
    <div style={{ display: "flex" }}>
      <div className="SubNavPointsBlock">
        <div className="namesData">
          <Autocomplete
            className="defaultAutoComplete"
            value={
              pathName?.includes("blood-results")
                ? patientResultsOptions[1]
                : patientResultsOptions[0]
            }
            disablePortal
            options={patientResultsOptions?.length ? patientResultsOptions : []}
            getOptionLabel={(option: any) =>
              typeof option === "string" ? option : option?.["title"]
            }
            onChange={handleOnChange}
            sx={{
              "& .MuiFormControl-root": {
                width: "190px",
                background: "#fff",
              },
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={"Select Result Type"}
                size="small"
              />
            )}
          />
        </div>
        <div className="eachBlocks">
          <Image alt="" src="/card.svg" height={16} width={16} />
          <div className="namesData">
            <label className="label">Patient ID</label>
            <p className="value">
              {patientsData?.patient_id
                ? patientsData?.patient_id?.toUpperCase()
                : "--"}
            </p>
          </div>
        </div>
        <div className="eachBlocks">
          <Image alt="" src="/vector-patient.svg" height={12} width={12} />
          <div className="namesData">
            <label className="label">First Name</label>
            <p className="value">
              {patientsData?.first_name ? patientsData?.first_name : "--"}
            </p>
          </div>
        </div>
        <div className="eachBlocks">
          <Image alt="" src="/vector-patient.svg" height={12} width={12} />
          <div className="namesData">
            <label className="label">Last Name</label>
            <p className="value">
              {patientsData?.last_name ? patientsData?.last_name : "--"}
            </p>
          </div>
        </div>
        <div className="eachBlocks">
          <Image alt="" src="/Group.svg" height={16} width={16} />
          <div className="namesData">
            <label className="label">Gender</label>
            <p className="value">
              {patientsData?.gender ? patientsData?.gender : "--"}
            </p>
          </div>
        </div>
        <div className="eachBlocks b-right">
          <Image alt="" src="/calendar.svg" height={13} width={13} />
          <div className="namesData">
            <label className="label">Date of Birth</label>
            <p className="value">
              {patientsData?.dob
                ? datePipe(patientsData?.dob, "MM-DD-YYYY")
                : "--"}
            </p>
          </div>
        </div>

        <Button
          className="changeBtn"
          size="small"
          onClick={() => setPatientsDetailsDialog(true)}
          variant="outlined"
        >
          {id ? "Change Patient" : "Search"}
        </Button>
      </div>
    </div>
  );
};
export default ResultsNavBar;
