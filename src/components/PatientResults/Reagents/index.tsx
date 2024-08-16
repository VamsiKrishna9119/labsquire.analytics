import { prepareURLEncodedParams } from "@/lib/prepareUrlEncodedParams";
import { getAllReagentsTestsAPI } from "@/services/patientResults/getAllPatientResultsAPIs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ReagentsFilters from "./ReagentsFilters";
import LoadingComponent from "@/components/core/LoadingComponent";
import Image from "next/image";
import ReagentsTable from "./ReagentsTable";

const Reagents = () => {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();

    const [loading, setLoading] = useState(false);
    const [reagentsData, setReagentsData] = useState<any[]>([])
    const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<any>();
    const [selectTests, setSelectTests] = useState<any>({})
    const [searchParams, setSearchParams] = useState(
        Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
    );

    const getReagentsTests = async ({
        test,
        fromDate,
        toDate,
        lab_id,
    }: any) => {
        setLoading(true);
        try {
            let queryParams: any = {};
            if (test.length) {
                queryParams["test"] = test;
            }
            if (lab_id) {
                queryParams["lab_id"] = lab_id;
            }
            if (fromDate) {
                queryParams["from_date"] = fromDate;
            }
            if (toDate) {
                queryParams["to_date"] = toDate;
            }
            if (Object.values(queryParams)?.length) {
                const response = await getAllReagentsTestsAPI(queryParams);

                let queryString = prepareURLEncodedParams("", queryParams);
                router.replace(`${pathname}${queryString}`);
                if (response.status == 200 || response.status == 201) {

                    setReagentsData(response?.data);
                }
            } else {
                setReagentsData([]);
                let queryString = prepareURLEncodedParams("", queryParams);
                router.replace(`${pathname}${queryString}`);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (params?.get("from_date") || params?.get("to_date") || params?.get("test") || params?.get("lab_id")) {
            getReagentsTests({
                fromDate: params?.get("from_date"),
                toDate: params?.get("to_date"),
                test: params?.getAll("test[]"),
                lab_id: params?.get("lab_id")
            });
        }
    }, []);

    useEffect(() => {
        setSearchParams(
            Object.fromEntries(new URLSearchParams(Array.from(params.entries())))
        );
    }, [params]);

    return (
        <div id="reagentsResults" className={"patientResultstsDashboard"}>
            <div className="reagentsContainer">
                <div className="navActionsBlock">
                    <h2 className="tableHeading">{"Reagents Tests"}</h2>
                    <ReagentsFilters
                        setDateFilterDefaultValue={setDateFilterDefaultValue}
                        dateFilterDefaultValue={dateFilterDefaultValue}
                        getReagentsTests={getReagentsTests}
                        searchParams={searchParams}
                        setReagentsData={setReagentsData}
                        reagentsData={reagentsData}
                        setSelectTests={setSelectTests}
                        selectTests={selectTests}
                    />
                </div>
                {reagentsData?.length ? (
                    <div className="eachPatientResultTable">
                        <div className="allPatientResultTable">
                            <div className="tableContainer">
                                <ReagentsTable reagentsData={reagentsData} />
                            </div>
                        </div>
                    </div>
                ) : !loading ? (
                    <div className="nodataBlock">
                        <Image src="/Search Image.svg" alt="" height={300} width={300} />
                        <h3 className="tableHeading">No Data</h3>
                    </div>
                ) : (
                    ""
                )}
            </div>
            <LoadingComponent loading={loading} />
        </div>
    );
}
export default Reagents;