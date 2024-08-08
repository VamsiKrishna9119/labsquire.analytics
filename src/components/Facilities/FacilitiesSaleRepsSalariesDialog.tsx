import CloseIcon from '@mui/icons-material/Close';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { styled } from '@mui/material/styles';
import Image from 'next/image';
import { useState } from 'react';
import { changeDateToUTC, createMonthYearArray, getUniqueYears } from '@/lib/helpers/apiHelpers';
import { addSerial } from '@/lib/Pipes/addSerial';
import { getAllCollectorsSalesRepsSalariesAPI, getAllSalesRepsSalariesAPI } from '@/services/facilitiesAPIs';
import GlobalDateRangeFilter from '../core/GlobalDateRangeFilter';
import LoadingComponent from '../core/LoadingComponent';
import { useRouter } from 'next/navigation';
import FacilityTypeSalesRepsSalariesTable from './FacilityTypeSalesRepsSalariesTable';
import { Typography } from '@mui/material';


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

                setHeaderMonths(createMonthYearArray(fromDate, toDate));
                let groupData: any = groupByYear(response?.data);

                // getColoumnWiseTotalCount(modifieData);
                let arrayOfData: any = [];

                Object.keys(groupData)?.map((item: string, index: number) => {
                    arrayOfData.push({ ...groupData[item], serial: index + 1 })
                })

                setGroupedByYearDataArray(arrayOfData);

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
    const getColoumnWiseTotalCount = (modifieData: any) => {
        const caseTypeTotals: { [key: string]: number } = {};
        modifieData.forEach((obj: any) => {
            Object.values(obj.monthwiseData).forEach((monthData: any) => {
                Object.entries(monthData).forEach(([caseType, value]: any) => {
                    caseTypeTotals[caseType] = (caseTypeTotals[caseType] || 0) + value;
                });
            });
        });
        setColoumnsSums(caseTypeTotals);
        let rowTotalSum = 0;
        modifieData.forEach((obj: any) => {
            rowTotalSum += obj.rowTotal;
        });

        const totalSums = [rowTotalSum];
        setTotalSumValues(totalSums);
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


    // Calculate the total sum of the monthly salaries
    const totalSum = (item: any): number => {
        const { sales_rep_id, sales_rep_name, serial, user_type, year, ...monthlyData } = item;

        return Object.values(monthlyData).reduce((acc: number, value: any) => acc + parseFloat(value || 0), 0);
    }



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
                // tabValue={tabValue}
                newFacilities={{}}
            />
            <LoadingComponent loading={loading} />
        </div>
    );
}
export default FacilitiesSaleRepsSalariesDialog;