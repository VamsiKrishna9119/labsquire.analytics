import { momentWithTimezone } from "@/lib/Pipes/timeFormat";
import { useState } from "react";
import LineGraphForResults from "../core/LineGraph/LineGraphForResults";
import LineGraphForPatientResult from "../core/LineGraph/LineGraphForPatientResult";

const BloodResultsTable = ({
  patientResultsData,
  title,
  patientsData,
}: any) => {
  const [rowResultsdata, setRowResultsData] = useState<number[]>([]);
  const [graphDialogOpen, setGraphDialogOpen] = useState(false);
  const [patientSingleRowData, setPatientSingleRowData] = useState({});

  const handleGraphClick = (test: any, title: string) => {
    const patientResults = patientResultsData[title];

    const graphData = patientResults.map((result: any) => ({
      date: result.date,
      result: result.results?.find(
        (ite: any) => ite.result_name == test.result_name
      )?.result,
    }));
    setRowResultsData(graphData);
    setGraphDialogOpen(true);
  };

  const getGraphValuesData = (
    patientResultsData: any,
    title: string,
    test: any
  ) => {
    return patientResultsData[title]
      .map((result: any) => {
        const value = parseFloat(
          result.results?.find(
            (ite: any) => ite.result_name == test.result_name
          )?.result
        );
        return !isNaN(value) ? value : null;
      })
      .filter((value: any) => value !== null);
  };

  return (
    <table>
      <thead>
        <tr>
          <th style={{ minWidth: "150px" }}>Result Code</th>
          <th style={{ minWidth: "150px" }}>Ref Range & Units</th>
          {patientResultsData[title]?.map((result: any, resultIndex: any) => (
            <th
              style={{ minWidth: "100px", maxWidth: "100px" }}
              key={resultIndex}
            >
              {momentWithTimezone(result?.date)}
            </th>
          ))}
          <th style={{ minWidth: "70px" }}>Trend</th>
        </tr>
      </thead>
      <tbody>
        {patientResultsData[title][0].results.map(
          (test: any, testIndex: any) => (
            <tr key={testIndex}>
              <td>{test.result_name ? test.result_name : "--"}</td>
              <td>
                {test.reference_range + " " + test.units
                  ? test.reference_range + " " + test.units
                  : "--"}
              </td>
              {patientResultsData[title].map(
                (result: any, resultIndex: any) => (
                  <td key={resultIndex}>
                    {
                      result.results?.find(
                        (ite: any) => ite.result_name == test.result_name
                      )?.result
                    }
                  </td>
                )
              )}
              <td>
                <div
                  onClick={() => {
                    handleGraphClick(test, title);
                    setPatientSingleRowData(test);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <LineGraphForResults
                    patientsData={patientsData}
                    graphValuesData={getGraphValuesData(
                      patientResultsData,
                      title,
                      test
                    )}
                  />
                </div>
              </td>
            </tr>
          )
        )}
      </tbody>
      <LineGraphForPatientResult
        graphDialogOpen={graphDialogOpen}
        setGraphDialogOpen={setGraphDialogOpen}
        graphValuesData={rowResultsdata}
        data={patientSingleRowData}
        graphColor="blue"
        tabValue="Patient Result"
        patientsData={patientsData}
      />
    </table>
  );
};
export default BloodResultsTable;
