import { Container } from "@mui/material";
import Image from "next/image";
import datePipe from "@/lib/Pipes/datePipe";
import { momentWithTimezone } from "@/lib/Pipes/timeFormat";

const PatientResultsExport = ({ patientResultsData }: any) => {
  return (
    <div>
      {Object.keys(patientResultsData).length ? (
        Object.keys(patientResultsData).map((title, index) => (
          <div key={index} style={{ marginTop: "30px" }}>
            <h2 className="tableHeading">{title}</h2>
            <div>
              <table>
                <thead
                  style={{ backgroundColor: "blue !important", color: "white" }}
                >
                  <tr>
                    <th style={{ minWidth: "150px" }}>Result Code</th>
                    <th style={{ minWidth: "150px" }}>Ref Range & Units</th>
                    {patientResultsData[title]?.map(
                      (result: any, resultIndex: any) => (
                        <th style={{ minWidth: "100px" }} key={resultIndex}>
                          {momentWithTimezone(result?.date)}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {patientResultsData[title][0].results.map(
                    (test: any, testIndex: any) => (
                      <tr key={testIndex}>
                        <td>{test.result_name ? test.result_name : "--"}</td>
                        <td>
                          {test.reference_range
                            ? test.reference_range + " " + test.units || ""
                            : "--"}
                        </td>
                        {patientResultsData[title].map(
                          (result: any, resultIndex: any) => (
                            <td key={resultIndex}>
                              {
                                result.results?.find(
                                  (ite: any) =>
                                    ite.result_name == test.result_name
                                )?.result
                              }
                            </td>
                          )
                        )}
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ))
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <Image src="/Search Image.svg" alt="" height={200} width={510} />
          <h3>No Data</h3>
        </div>
      )}
    </div>
  );
};
export default PatientResultsExport;
