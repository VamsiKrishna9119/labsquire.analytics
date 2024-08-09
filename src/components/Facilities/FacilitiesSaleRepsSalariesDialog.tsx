import { Backdrop, Typography } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import { styled } from '@mui/material/styles';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { changeDateToUTC, createMonthYearArray } from '@/lib/helpers/apiHelpers';
import { getAllSalesRepsSalariesAPI } from '@/services/facilitiesAPIs';
import GlobalDateRangeFilter from '../core/GlobalDateRangeFilter';
import FacilityTypeSalesRepsSalariesTable from './FacilityTypeSalesRepsSalariesTable';


const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
}));

const FacilitiesSaleRepsSalariesDialog = ({
    facilityId
}: any) => {
    const router = useRouter();

    const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<any>();
    const [fromDate, setFromDate] = useState<any>();
    const [toDate, setToDate] = useState<any>();
    const [groupedByYearDataArray, setGroupedByYearDataArray] = useState<any[]>([]);//
    const [coloumSums, setColoumnsSums] = useState({});
    const [headerMonths, setHeaderMonths] = useState<any>([]);
    const [totalSumValues, setTotalSumValues] = useState<any>([]);
    const [loading, setLoading] = useState(false);


    const onChangeData = (fromDate: any, toDate: any) => {
        if (fromDate && toDate) {
            setDateFilterDefaultValue(changeDateToUTC(fromDate, toDate));
            setFromDate(fromDate);
            setToDate(toDate)
            getAllSalaries({
                fromDate,
                toDate
            });
        } else {
            setDateFilterDefaultValue('');
            setFromDate('');
            setToDate('');
            setGroupedByYearDataArray([]);
            setHeaderMonths([]);
        }
    };

    const groupByYear = (data: any[]) => {
        return data.reduce((acc: any, item: any) => {
            const name = item.sales_rep_name;

            const { sales_rep_id, serial, user_type, ...filteredItem } = item;

            if (!acc[name]) {
                acc[name] = {};
            }

            Object.assign(acc[name], filteredItem);

            return acc;
        }, {});
    };

    const getAllSalaries = async ({ fromDate, toDate }: any) => {
        let queryParams: any = {};

        if (fromDate) {
            queryParams["from_date"] = fromDate;
        }
        if (toDate) {
            queryParams["to_date"] = toDate;
        }
        setLoading(true);

        try {
            const response = await getAllSalesRepsSalariesAPI(facilityId, queryParams)

            if (response.status === 200 || response.status === 201) {

                let months = createMonthYearArray(fromDate, toDate)

                setHeaderMonths(createMonthYearArray(fromDate, toDate));
                let groupData: any = groupByYear(response?.data);

                // getColoumnWiseTotalCount(modifieData);
                let arrayOfData: any = [];

                Object.keys(groupData)?.map((item: string, index: number) => {
                    arrayOfData.push({ ...groupData[item], serial: index + 1 })
                })

                setGroupedByYearDataArray(arrayOfData);
                getColoumnWiseTotalCount(arrayOfData, months);

            } else {
                throw response;
            }



        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false)
        }
    };

    //get the coloumn wise sum count
    const getColoumnWiseTotalCount = (modifiedData: any, months: any) => {
        const caseTypeTotals: { [key: string]: number } = {};

        // Calculate totals for each month
        modifiedData.forEach((row: any) => {
            months.forEach((month: any) => {
                const value = row[month.value] || 0;
                caseTypeTotals[month.value] = (caseTypeTotals[month.value] || 0) + value;
            });
        });

        // Update the state with calculated totals
        setTotalSumValues(caseTypeTotals);
    };


    const columnDef = [
        {
            accessorFn: (row: any) => row.serial,
            id: "id",
            header: () => <span>S.No</span>,
            footer: (props: any) => props.column.id,
            width: "60px",
            minWidth: "60px",
            maxWidth: "60px",
        },
        {
            accessorFn: (row: any) => row.sales_rep_name,
            id: "sales_rep_name",
            header: () => <span style={{ whiteSpace: "nowrap" }}>SALES REP NAME</span>,
            footer: (props: any) => props.column.id,
            width: "220px",
            maxWidth: "220px",
            minWidth: "220px",
            cell: (info: any) => {
                return (
                    <span
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                            router.push(`/sales-salaries?search=${info.row.original.sales_rep_name}&year=${info.row.original.year}`)
                        }}
                    >
                        {info.row.original.sales_rep_name}
                    </span>
                );
            },
        },
    ];

    const addtionalcolumns = headerMonths?.map((item: any) => ({
        accessorFn: (row: any) => row[item.value],
        id: item.value,
        header: () => (
            <span style={{ whiteSpace: "nowrap" }}>{item?.title}</span>
        ),
        footer: (props: any) => props.column.id,
        width: "80px",
        maxWidth: "220px",
        minWidth: "220px",
        sortDescFirst: false,
        cell: (info: any) => (
            <span>
                {info.getValue() || 0}
            </span>
        ),
    }));

    const addAddtionalColoumns = [
        ...columnDef,
        ...addtionalcolumns
    ];



    return (

        <div style={{ position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", gap: 10 }}>

                    <Image alt="" src="/tableDataIcon.svg" height={20} width={20} />
                    <Typography>
                        Month Wise Sales Reps Salaries
                    </Typography>
                </div>
                <GlobalDateRangeFilter
                    onChangeData={onChangeData}
                    dateFilterDefaultValue={dateFilterDefaultValue}
                />
            </div>

            <FacilityTypeSalesRepsSalariesTable
                data={groupedByYearDataArray}
                columns={addAddtionalColoumns}
                totalSumValues={totalSumValues}
                loading={loading}
                headerMonths={headerMonths}
            />
            {
                loading ? (
                    <Backdrop
                        open={true}
                        style={{
                            zIndex: 9999,
                            color: "red",
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            background: "rgba(256,256,256,0.8)",
                        }}
                    >
                        <object
                            type="image/svg+xml"
                            data={"/core/loading.svg"}
                            width={150}
                            height={150}
                        />
                    </Backdrop>
                ) : (
                    ""
                )
            }
        </div>
    );
}
export default FacilitiesSaleRepsSalariesDialog;