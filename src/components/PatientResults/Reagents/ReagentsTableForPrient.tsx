import { momentWithTimezone } from "@/lib/Pipes/timeFormat";
import dayjs from "dayjs";

const ReagentsTableForPriient = ({ reagentsData }: any) => {

    const uniqueDates = Array.from(new Set(reagentsData.map((item: any) => item.date)));
    const filteredKeys = Object.keys(reagentsData[0])
        .filter(key => !['date', 'id', 'hospital_id', 'lab_id'].includes(key))
        .map(key => key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));

    return (
        <table>
            <thead style={{ backgroundColor: 'blue' }}>
                <tr>
                    <th style={{ minWidth: "100px" }}>Tests</th>
                    {uniqueDates.map((date: any, index: any) => (
                        <th key={index} style={{ minWidth: "100px" }}>{dayjs(date).format("MM-DD-YYYY")}</th>
                    ))}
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

                    </tr>
                ))}
            </tbody>
        </table>
    );
}
export default ReagentsTableForPriient;