import GlobalDateRangeFilter from "@/components/core/GlobalDateRangeFilter";
import ReactDOMServer from "react-dom/server";
import dayjs from "dayjs";
import { useEffect } from "react";
import ReagentsTableForPriient from "./ReagentsTableForPrient";
import { Button } from "@mui/material";

const ReagentsFilters = ({
    setDateFilterDefaultValue,
    dateFilterDefaultValue,
    getReagentsTests,
    searchParams,
    setReagentsData,
    reagentsData
}: any) => {

    const downloadAsPdf = async () => {
        const downloadRefElement = (
            <ReagentsTableForPriient reagentsData={reagentsData} />
        );

        const htmlString: any = ReactDOMServer.renderToString(downloadRefElement);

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
                printWindow.focus();
                printWindow.print();
            }, 100);
        } catch (error) {
            console.error("An error occurred while writing to the document:", error);
        }
    };


    const onChangeData = (fromDate: any, toDate: any) => {
        if (fromDate) {
            getReagentsTests({
                fromDate: fromDate,
                toDate: toDate,
            });
            const fromDateUTC = dayjs(fromDate).toDate();
            const toDateUTC = dayjs(toDate).toDate();
            setDateFilterDefaultValue([fromDateUTC, toDateUTC]);
        } else {
            setDateFilterDefaultValue("", "");
            // getReagentsTests({
            //     fromDate: "",
            //     toDate: "",
            // });
            setReagentsData(null);
        }
    };

    useEffect(() => {
        if (searchParams) {
            onChangeData(
                searchParams?.from_date,
                searchParams?.to_date
            )
        }
    }, [searchParams])


    return (
        <div
            style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "10px",
                flexWrap: "wrap",
            }}
        >
            <GlobalDateRangeFilter
                onChangeData={onChangeData}
                dateFilterDefaultValue={dateFilterDefaultValue}
            />
            <Button
                onClick={() => {
                    downloadAsPdf();
                }}
                disabled={reagentsData?.length > 0 ? false : true}
                variant="contained"
                className="exportBtn"
            >
                Export to pdf
            </Button>
        </div>
    );
}
export default ReagentsFilters;