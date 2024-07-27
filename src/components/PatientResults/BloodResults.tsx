"use client";
import {
  getAllPatientNamesAPI,
  getAllPatientResultsAPI,
  getSinglePatientResultAPI,
} from "@/services/patientResults/getAllPatientResultsAPIs";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import LoadingComponent from "../core/LoadingComponent";
import BloodResultsFilters from "./BloodResultsFilters";
import BloodResultsTable from "./BloodResultsTable";
import ResultsNavBar from "./ToxiCologyResults/ResultsNavBar";
import ToxiCologyPatientDetailsDialog from "./ToxiCologyResults/PatientDetailsDialog";

const BloodResults = () => {
  const { id } = useParams();
  const router = useRouter();
  const params = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [showLoading, setShowLoading] = useState(false);
  const [patientDetails, setPatientDetails] = useState<any>();
  const [rowResultsdata, setRowResultsData] = useState<number[]>([]);
  const [patientsData, setPatientsData] = useState<any>({});
  const [patientResultsData, setPatientResultsData] = useState<any>([]);
  const [resultsTestNames, setResultsTestNames] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [patientsDetailsDialog, setPatientsDetailsDialog] = useState<any>();
  const [searchParams, setSearchParams] = useState(
    Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
  );

  const sortedPatientNames = [...resultsTestNames].sort((a, b) =>
    a.localeCompare(b)
  );

  const getPatientResults = async ({ patient_id, result_name }: any) => {
    setShowLoading(true);
    try {
      let queryParams: any = {
        patient_id: patient_id,
        result_name: result_name,
      };
      const response = await getAllPatientResultsAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        let groupedPatientResultsData = transformData(
          response?.data[0]?.final_results
        );
        setPatientsData(response?.data);
        setPatientResultsData(groupedPatientResultsData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setShowLoading(false);
    }
  };

  const getSinglePatientResult = async () => {
    setLoading(true);
    try {
      const response = await getSinglePatientResultAPI(id);
      if (response.status == 200 || response.status == 201) {
        setPatientDetails(response?.data);
        console.log(response?.data, "sdapsdppsdp");
        getPatientResults({
          patient_id: response?.data?.patient_id,
        });
        getTestNames({
          patient_id: response?.data?.patient_id,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getTestNames = async ({ patient_id }: any) => {
    try {
      let queryParams: any = {
        patient_id: patient_id,
      };
      const response = await getAllPatientNamesAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        setResultsTestNames(response?.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const transformData = (data: any[]) => {
    const result: any = {};

    data?.forEach((entry: { date: any; results: any[] }) => {
      const date = entry.date;
      entry.results.forEach((test: { category: any }) => {
        const category = test.category;

        if (!result[category]) {
          result[category] = [];
        }
        let dateEntry = result[category].find(
          (e: { date: any }) => e.date === date
        );
        if (!dateEntry) {
          dateEntry = {
            date: date,
            results: [],
          };
          result[category].push(dateEntry);
        }
        dateEntry.results.push(test);
      });
    });

    Object.keys(result).forEach((category) => {
      result[category].sort((a: { date: string }, b: { date: string }) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return dateA.getTime() - dateB.getTime();
      });
    });

    return result;
  };

  useEffect(() => {
    getSinglePatientResult();
  }, []);

  return (
    <div id="toxicologyResults" className={"patientResultstsDashboard"}>
      <div className="subNavBar">
        <ResultsNavBar
          patientsData={patientDetails}
          setPatientsDetailsDialog={setPatientsDetailsDialog}
          searchParams={searchParams}
        />
      </div>
      <div
        className="toxicologyContainer"
        style={{
          maxHeight: "calc(100vh - 150px)",
          overflowY: "auto",
          paddingTop: "0",
        }}
      >
        <div
          className="navActionsBlock"
          style={{
            position: "sticky",
            top: "0",
            zIndex: "2",
            paddingTop: "10px",
          }}
        >
          <h2 className="tableHeading">{"Blood Results"}</h2>
          <BloodResultsFilters
            sortedPatientNames={sortedPatientNames}
            selectedPatient={selectedPatient}
            setSelectedPatient={setSelectedPatient}
            patientDetails={patientDetails}
            getPatientResults={getPatientResults}
            patientResultsData={patientResultsData}
          />
        </div>

        <div className="eachPatientResultTable">
          <div className="allPatientResultTable" style={{ border: "0 " }}>
            {Object.keys(patientResultsData).length ? (
              Object.keys(patientResultsData).map((title, index) => (
                <div
                  style={{
                    display: "flex",
                    overflow: "auto",
                    flexDirection: "column",
                  }}
                  key={index}
                >
                  <h2 className="tableHeading">{title}</h2>
                  <div
                    className="tableContainer"
                    style={{ marginBottom: "1.5rem" }}
                  >
                    <BloodResultsTable
                      patientResultsData={patientResultsData}
                      title={title}
                      patientsData={patientsData}
                    />
                  </div>
                </div>
              ))
            ) : !loading ? (
              <div className="nodataBlock">
                <Image
                  src="/Search Image.svg"
                  alt=""
                  height={300}
                  width={300}
                />
                <h3 className="tableHeading">No Data</h3>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
      <ToxiCologyPatientDetailsDialog
        patientsDetailsDialog={patientsDetailsDialog}
        setPatientsDetailsDialog={setPatientsDetailsDialog}
      />
      <LoadingComponent loading={loading} />
    </div>
  );
};

export default BloodResults;
