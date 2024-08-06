import CloseIcon from '@mui/icons-material/Close';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { styled } from '@mui/material/styles';
import Image from 'next/image';
import { useState } from 'react';
import { changeDateToUTC } from '@/lib/helpers/apiHelpers';
import { addSerial } from '@/lib/Pipes/addSerial';
import { getAllCollectorsSalesRepsSalariesAPI, getAllSalesRepsSalariesAPI } from '@/services/facilitiesAPIs';
import GlobalDateRangeFilter from '../core/GlobalDateRangeFilter';
import LoadingComponent from '../core/LoadingComponent';
import { useRouter } from 'next/navigation';


const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
}));

const FacilitiesSaleRepsSalariesDialog = ({
    open,
    handleClose,
    facilityName,
    setFacilityName,
    setFacilityId,
    facilityId
}: any) => {
    const router = useRouter();

    const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<any>();
    const [fromDate, setFromDate] = useState<any>();
    const [toDate, setToDate] = useState<any>();
    const [mergedData, setMergedData] = useState<any[]>([]);
    const [groupedByYearData, setGroupedByYearData] = useState<any>({});
    const [loading, setLoading] = useState(false);

    const onChangeData = (fromDate: any, toDate: any) => {
        if (fromDate) {
            setDateFilterDefaultValue(changeDateToUTC(fromDate, toDate));
            setFromDate(fromDate);
            setToDate(toDate)
        } else {
            setDateFilterDefaultValue('');
            setFromDate('');
            setToDate('');
            setGroupedByYearData({});
            setMergedData([]);
        }
    };

    const groupByYear = (data: any[]) => {
        return data.reduce((acc: any, item: any) => {
            const year = item.year;
            if (!acc[year]) {
                acc[year] = [];
            }
            acc[year].push(item);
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
            const [collectorsResponse, salesRepsResponse] = await Promise.all([
                getAllCollectorsSalesRepsSalariesAPI(facilityId, queryParams),
                getAllSalesRepsSalariesAPI(facilityId, queryParams)
            ]);

            let combinedData: any[] = [];

            if (collectorsResponse.status === 200 || collectorsResponse.status === 201) {
                combinedData = combinedData.concat(collectorsResponse.data.map((item: any) => ({
                    ...item,
                    user_type: 'collector'
                })));
            }

            if (salesRepsResponse.status === 200 || salesRepsResponse.status === 201) {
                combinedData = combinedData.concat(salesRepsResponse.data.map((item: any) => ({
                    ...item,
                    user_type: 'sales_rep'
                })));
            }

            const combinedDataWithSerial = addSerial(combinedData, 1, combinedData.length);
            setMergedData(combinedDataWithSerial);
            setGroupedByYearData(groupByYear(combinedDataWithSerial));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false)
        }
    };

    // Calculate the total sum of the monthly salaries
    const totalSum = (item: any): number => {
        const { sales_rep_id, sales_rep_name, serial, user_type, year, ...monthlyData } = item;

        return Object.values(monthlyData).reduce((acc: number, value: any) => acc + parseFloat(value || 0), 0);
    }



    return (
        <BootstrapDialog
            onClose={() => {
                handleClose();
                setFromDate("");
                setToDate("");
                setDateFilterDefaultValue("");
                setFacilityId("");
                setFacilityName("");
                setMergedData([]);
            }}
            aria-labelledby="customized-dialog-title"
            open={open}
        >
            <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
                {facilityName}
            </DialogTitle>
            <GlobalDateRangeFilter
                onChangeData={onChangeData}
                dateFilterDefaultValue={dateFilterDefaultValue}
            />
            <Button
                variant='contained'
                disabled={!(fromDate || toDate)}
                onClick={() => {
                    getAllSalaries({
                        fromDate,
                        toDate
                    });
                }}
            >
                Get All Salaries
            </Button>
            <IconButton
                aria-label="close"
                onClick={() => {
                    handleClose();
                    setFromDate("");
                    setToDate("");
                    setDateFilterDefaultValue("");
                    setFacilityId("");
                    setFacilityName("");
                    setMergedData([]);
                }}
                sx={{
                    position: 'absolute',
                    right: 8,
                    top: 8,
                    color: (theme) => theme.palette.grey[500],
                }}
            >
                <CloseIcon />
            </IconButton>
            <DialogContent dividers>
                {Object.keys(groupedByYearData).length ? (
                    Object.keys(groupedByYearData).map((year, yearIndex) => (
                        <div key={yearIndex}>

                            <table>
                                <thead>
                                    <tr>
                                        <th>S.NO</th>
                                        <th>Date</th>
                                        {groupedByYearData[year].map((name: any, nameIndex: any) => (
                                            <th
                                                key={nameIndex}
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => {
                                                    router.push(`/sales-salaries?search=${name?.sales_rep_name}&year=${year}`)
                                                }}
                                            >
                                                {name?.sales_rep_name}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* {groupedByYearData[year].map((item: any, index: any) => ( */}
                                    <tr>
                                        <td>{yearIndex + 1}</td>
                                        <td
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => {
                                                router.push(`/sales-salaries?year=${year}`)
                                            }}
                                        >{year}</td>
                                        {groupedByYearData[year].map((item: any, index: any) => (
                                            <td
                                                key={index}
                                            >
                                                {totalSum(item)}
                                            </td>
                                        ))}
                                    </tr>

                                </tbody>
                            </table>
                        </div>
                    ))
                ) : !loading ? (
                    <div className="nodataBlock">
                        <Image
                            src="/Search Image.svg"
                            alt=""
                            height={300}
                            width={300}
                        />
                        <h3 className="tableHeading">No Data</h3>
                    </div>
                ) : (
                    ""
                )}
            </DialogContent>
            <LoadingComponent loading={loading} />
        </BootstrapDialog>
    );
}
export default FacilitiesSaleRepsSalariesDialog;