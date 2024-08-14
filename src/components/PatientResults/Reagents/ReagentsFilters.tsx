import GlobalDateRangeFilter from "@/components/core/GlobalDateRangeFilter";
import dayjs from "dayjs";
import { useEffect } from "react";

const ReagentsFilters = ({
    setDateFilterDefaultValue,
    dateFilterDefaultValue,
    getReagentsTests,
    searchParams,
    setReagentsData
}: any) => {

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
        <div>
            <GlobalDateRangeFilter
                onChangeData={onChangeData}
                dateFilterDefaultValue={dateFilterDefaultValue}
            />
        </div>
    );
}
export default ReagentsFilters;