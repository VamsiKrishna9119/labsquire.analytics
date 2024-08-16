import GlobalDateRangeFilter from "@/components/core/GlobalDateRangeFilter";
import ReactDOMServer from "react-dom/server";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import ReagentsTableForPriient from "./ReagentsTableForPrient";
import { Button } from "@mui/material";
import { getAllTestsAPI } from "@/services/patientResults/getAllPatientResultsAPIs";
import AutocompleteForSelectTests from "@/components/core/AutocompleteForSelectTests";
import { useSearchParams } from "next/navigation";
import { labConstants } from "@/lib/constants/filterOptions";
import SelectLab from "@/components/core/SelectLab";

const ReagentsFilters = ({
    setDateFilterDefaultValue,
    dateFilterDefaultValue,
    getReagentsTests,
    searchParams,
    setReagentsData,
    reagentsData,
    setSelectTests,
    selectTests
}: any) => {
    const params = useSearchParams();

    const [testsData, setTestsData] = useState<any[]>([]);
    const [labId, setLabId] = useState<any>({});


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

    const getAllTests = async () => {
        try {
            const response = await getAllTestsAPI();
            if (response.status == 200 || response.status == 201) {
                const data = response?.data;

                const groupedData: any = {};

                data.forEach((item: any) => {
                    if (!groupedData[item.category]) {
                        groupedData[item.category] = {
                            category: item.category,
                            category_code: item.category_code,
                            test_name: [],
                            test_key: []
                        };
                    }

                    groupedData[item.category].test_name.push(item.test_name);

                    if (item.test_key !== "null") {
                        groupedData[item.category].test_key.push(item.test_key);
                    }
                });

                const groupedDataArray = Object.values(groupedData).filter((group: any) => group.test_key.length > 0);

                setTestsData(groupedDataArray);
            }
        } catch (err) {
            console.error(err);
        }
    };


    const onChangeData = (fromDate: any, toDate: any) => {
        if (fromDate) {
            getReagentsTests({
                test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
                lab_id: params?.get("lab_id") ? params?.get("lab_id") : "",
                fromDate: fromDate,
                toDate: toDate,
            });
            const fromDateUTC = dayjs(fromDate).toDate();
            const toDateUTC = dayjs(toDate).toDate();
            setDateFilterDefaultValue([fromDateUTC, toDateUTC]);
        } else {
            setDateFilterDefaultValue("", "");
            getReagentsTests({
                test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
                lab_id: params?.get("lab_id"),
                fromDate: '',
                toDate: '',
            });
        }
    };

    const onUpdateTests = (value: any) => {
        if (value) {
            getReagentsTests({
                test: value?.test_key,
                lab_id: params?.get("lab_id"),
                fromDate: params?.get("from_date"),
                toDate: params?.get("to_date"),
            });
            setSelectTests(value);
        } else {
            setSelectTests(null)
            getReagentsTests({
                test: '',
                lab_id: params?.get("lab_id"),
                fromDate: params?.get("from_date") ? params?.get("from_date") : "",
                toDate: params?.get("to_date") ? params?.get("to_date") : "",
            });
        }
    }

    const onUpdateLab = (value: any) => {
        console.log(value);

        if (value) {
            getReagentsTests({
                lab_id: value?.id,
                test: params?.get("test[]") ? params?.get("test[]") : undefined,
                fromDate: params?.get("from_date"),
                toDate: params?.get("to_date"),
            });
            setLabId(value);
        } else {
            setLabId(null)
            getReagentsTests({
                lab_id: '',
                test: params?.get("test[]") ? params?.get("test[]") : undefined,
                fromDate: params?.get("from_date") ? params?.get("from_date") : "",
                toDate: params?.get("to_date") ? params?.get("to_date") : "",
            });
        }
    }

    useEffect(() => {
        if (params?.get("from_date") || params?.get("to_date")) {
            onChangeData(
                params?.get("from_date"),
                params?.get("to_date"),
            )
        } else {
            onChangeData(
                "",
                "",
            )
        }
    }, [params?.get("from_date"), params?.get("to_date")])

    useEffect(() => {
        getAllTests();
    }, [])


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
            <AutocompleteForSelectTests
                testsData={testsData}
                setSelectTests={setSelectTests}
                onUpdateTests={onUpdateTests}
                placeholder="Select Category"
            />
            {/* <SelectLab
                labConstants={labConstants}
                setLabId={setLabId}
                onUpdateLab={onUpdateLab}
                placeholder="Select Lab"
            /> */}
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