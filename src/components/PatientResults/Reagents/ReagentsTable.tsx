import GraphDialogForToxiResults from "@/components/core/GrpahDilogInToxiResults";
import LineGraphForPatientResult from "@/components/core/LineGraph/LineGraphForPatientResult";
import LineGraphForResults from "@/components/core/LineGraph/LineGraphForResults";
import { momentWithTimezone } from "@/lib/Pipes/timeFormat";
import dayjs from "dayjs";
import { useState } from "react";

const ReagentsTable = ({
    reagentsData
}: any) => {

    const [rowResultsdata, setRowResultsData] = useState<number[]>([]);
    const [graphDialogOpen, setGraphDialogOpen] = useState(false);
    const [patientSingleRowData, setPatientSingleRowData] = useState({});

    const getGraphValuesData = (testKey: any) => {
        return reagentsData.map((data: any) => ({
            date: data.date,
            result: data[testKey.toLowerCase().replace(/\s+/g, '_')] || 0,
        }));
    };

    const uniqueDates = Array.from(new Set(reagentsData.map((item: any) => item.date)));
    const filteredKeys = Object.keys(reagentsData[0])
        .filter(key => !['date', 'id', 'hospital_id', 'lab_id'].includes(key))
        .map(key => key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));

    const getlineGraph = (testKey: any) => {
        return reagentsData.map((data: any) => (
            data[testKey.toLowerCase().replace(/\s+/g, '_')] || 0
        ));
    };

    return (
        <table>
            <thead style={{ backgroundColor: 'lightblue' }}>
                <tr>
                    <th style={{ minWidth: "100px" }}>Tests</th>
                    {uniqueDates.map((date: any, index: any) => (
                        <th key={index} style={{ minWidth: "100px" }}>{dayjs(date).format("MM-DD-YYYY")}</th>
                    ))}
                    {/* <th style={{ minWidth: "70px" }}>Trend</th> */}
                </tr>
            </thead>
            <tbody>
                {filteredKeys.map((key, index) => (
                    <tr key={index}>
                        <td>{key}</td>
                        {uniqueDates.map((date, idx) => {
                            const item = reagentsData.find((data: any) => data.date === date);
                            return (
                                <td key={idx}>
                                    {item ? item[key.toLowerCase().replace(/\s+/g, '_')] : '--'}
                                </td>
                            );
                        })}
                        {/* <td
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                                const dataForGraph = getGraphValuesData(key);

                                if (dataForGraph.length > 0) {
                                    setRowResultsData(dataForGraph);
                                    setGraphDialogOpen(true);
                                }
                            }}
                        >
                            <LineGraphForResults
                                patientsData={[]}
                                graphValuesData={getlineGraph(key)}
                            />
                        </td> */}
                    </tr>
                ))}
            </tbody>
            {/* <LineGraphForPatientResult
                graphDialogOpen={graphDialogOpen}
                setGraphDialogOpen={setGraphDialogOpen}
                graphValuesData={rowResultsdata}
                data={patientSingleRowData}
                graphColor="blue"
                tabValue="Reagents Tests"
                patientsData={[]}
            /> */}
        </table>
    );
}

export default ReagentsTable;
