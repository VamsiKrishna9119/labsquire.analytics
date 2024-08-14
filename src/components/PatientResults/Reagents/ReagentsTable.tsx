import { momentWithTimezone } from "@/lib/Pipes/timeFormat";

const ReagentsTable = ({
    reagentsData
}: any) => {

    const transformKey = (key: string) => {
        return key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    const filteredKeys = Object.keys(reagentsData[0])
        .filter(key => !['date', 'id', 'hospital_id', 'lab_id'].includes(key))
        .map(key => transformKey(key));

    return (
        <table>
            <thead style={{ backgroundColor: 'lightblue' }}>
                <th style={{ minWidth: "100px" }}>Date</th>
                {filteredKeys.map((key, index) => (
                    <th key={index} style={{ minWidth: "100px" }}>{key}</th>
                ))}
                <th style={{ minWidth: "70px" }}>Trend</th>
            </thead>
            <tbody>
                {reagentsData?.map((item: any, index: any) => (
                    <tr key={index}>
                        <td>
                            {momentWithTimezone(item?.date)}
                        </td>

                        {Object.keys(item)
                            .filter(key => !['date', 'id', 'hospital_id', 'lab_id'].includes(key))
                            .map((key, idx) => (
                                <td key={idx}>
                                    {item[key]}
                                </td>
                            ))}
                        <td>graph</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
export default ReagentsTable;