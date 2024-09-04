import GlobalDateRangeFilter from "@/components/core/GlobalDateRangeFilter";
import ReactDOMServer from "react-dom/server";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { startOfMonth } from "date-fns";
import ReagentsTableForPriient from "./ReagentsTableForPrient";
import { Button } from "@mui/material";
import {
  getAllReagentsFacilitiesAPI,
  getAllTestsAPI,
} from "@/services/patientResults/getAllPatientResultsAPIs";
import AutocompleteForSelectTests from "@/components/core/AutocompleteForSelectTests";
import { useSearchParams } from "next/navigation";
import SelectLab from "@/components/core/SelectLab";
import AutocompleteForSelectFacility from "@/components/core/AutoCompleteForSelectFacility";
// import { exportReagentsTestsTable } from "@/lib/helpers/exportsHelpers";

const ReagentsFilters = ({
  setDateFilterDefaultValue,
  dateFilterDefaultValue,
  getReagentsTests,
  setReagentsData,
  reagentsData,
  setSelectTests,
  selectTests,
}: any) => {
  const params = useSearchParams();

  const [testsData, setTestsData] = useState<any[]>([]);
  const [labId, setLabId] = useState<any>({});
  const [facilitiesData, setFacilitisData] = useState<any[]>([]);
  const [selectFacility, setSelectFacility] = useState<any>(null);

  // const uniqueDates = Array.from(new Set(reagentsData.map((item: any) => item.date)));
  //   const filteredKeys = Object.keys(reagentsData[0])
  //       .filter(key => !['date', 'id', 'hospital_id', 'lab_id'].includes(key))
  //       .map(key => key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));
        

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
              test_key: [],
            };
          }
          groupedData[item.category].test_name.push(item.test_name);
          if (item.test_key !== "null") {
            groupedData[item.category].test_key.push(item.test_key);
          }
        });

        const groupedDataArray = Object.values(groupedData).filter(
          (group: any) => group.test_key.length > 0
        );

        setTestsData(groupedDataArray);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getAllReagentsFacilities = async ({ lab_id }: any) => {
    try {
      let queryParams: any = {};
      if (lab_id) {
        queryParams["labId"] = lab_id;
      }
      const response = await getAllReagentsFacilitiesAPI(queryParams);
      if (response.status == 200 || response.status == 201) {
        setFacilitisData(response?.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const onChangeData = (from_date: any, to_date: any) => {
    if (from_date && to_date) {
      getReagentsTests({
        test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
        lab_id: params?.get("lab_id") ? params?.get("lab_id") : "",
        category: params?.get("category") ? params?.get("category") : "",
        hospital_id: params?.get("hospital_id")
          ? params?.get("hospital_id")
          : "",
        from_date: from_date,
        to_date: to_date,
      });
      const from_dateUTC = dayjs(from_date).toDate();
      const toDateUTC = dayjs(to_date).toDate();
      setDateFilterDefaultValue([from_dateUTC, toDateUTC]);
    } else {
      const currentYearStart = startOfMonth(new Date());
      const today = new Date();
      const formattedFromDate = dayjs(currentYearStart).format("YYYY-MM-DD");
      const formattedToDate = dayjs(today).format("YYYY-MM-DD");
      const from_dateUTC = dayjs(formattedFromDate).toDate();
      const toDateUTC = dayjs(formattedToDate).toDate();
      setDateFilterDefaultValue([from_dateUTC, toDateUTC]);
      getReagentsTests({
        test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
        lab_id: params?.get("lab_id") ? params?.get("lab_id") : "",
        category: params?.get("category") ? params?.get("category") : "",
        hospital_id: params?.get("hospital_id")
          ? params?.get("hospital_id")
          : "",
        from_date: formattedFromDate,
        to_date: formattedToDate,
      });
    }
  };

  const onUpdateTests = (value: any) => {
    if (value) {
      getReagentsTests({
        test: value?.test_key,
        category: value?.category_code,
        lab_id: params?.get("lab_id") ? params?.get("lab_id") : "",
        from_date: params?.get("from_date") ? params?.get("from_date") : "",
        to_date: params?.get("to_date") ? params?.get("to_date") : "",
        hospital_id: params?.get("hospital_id")
          ? params?.get("hospital_id")
          : "",
      });
      setSelectTests(value);
    } else {
      setSelectTests(null);
      getReagentsTests({
        test: "",
        category: "",
        lab_id: params?.get("lab_id") ? params?.get("lab_id") : "",
        from_date: params?.get("from_date") ? params?.get("from_date") : "",
        to_date: params?.get("to_date") ? params?.get("to_date") : "",
        hospital_id: params?.get("hospital_id")
          ? params?.get("hospital_id")
          : "",
      });
    }
  };

  const onUpdateFacility = (value: any) => {
    if (value) {
      getReagentsTests({
        hospital_id: value?._id,
        test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
        category: params?.get("category") ? params?.get("category") : "",
        lab_id: params?.get("lab_id") ? params?.get("lab_id") : "",
        from_date: params?.get("from_date") ? params?.get("from_date") : "",
        to_date: params?.get("to_date") ? params?.get("to_date") : "",
      });
      setSelectFacility(value);
    } else {
      setSelectFacility(null);
      getReagentsTests({
        hospital_id: "",
        test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
        category: params?.get("category") ? params?.get("category") : "",
        lab_id: params?.get("lab_id") ? params?.get("lab_id") : "",
        from_date: params?.get("from_date") ? params?.get("from_date") : "",
        to_date: params?.get("to_date") ? params?.get("to_date") : "",
      });
    }
  };

  const onUpdateLab = (value: any) => {
    if (value) {
      getReagentsTests({
        lab_id: value?.id,
        test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
        from_date: params?.get("from_date") ? params?.get("from_date") : "",
        to_date: params?.get("to_date") ? params?.get("to_date") : "",
        category: params?.get("category") ? params?.get("category") : "",
        hospital_id: params?.get("hospital_id")
          ? params?.get("hospital_id")
          : "",
      });
      setLabId(value);
    } else {
      // const labData = {
      //   title: "Microgen Health",
      //   id: 1,
      // };
      setLabId(null);
      getReagentsTests({
        lab_id: "",
        test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
        from_date: params?.get("from_date") ? params?.get("from_date") : "",
        to_date: params?.get("to_date") ? params?.get("to_date") : "",
        category: params?.get("category") ? params?.get("category") : "",
        hospital_id: params?.get("hospital_id")
          ? params?.get("hospital_id")
          : "",
      });
    }
  };

  useEffect(() => {
    if (params?.get("from_date") && params?.get("to_date")) {
      const formattedFromDate = params?.get("from_date");
      const formattedToDate = params?.get("to_date");
      onChangeData(formattedFromDate, formattedToDate);
    } else {
      const currentYearStart = startOfMonth(new Date());
      const today = new Date();
      const formattedFromDate = dayjs(currentYearStart).format("YYYY-MM-DD");
      const formattedToDate = dayjs(today).format("YYYY-MM-DD");
      onChangeData(formattedFromDate, formattedToDate);
    }
  }, [params?.get("from_date"), params?.get("to_date")]);

  useEffect(() => {
    getAllTests();
    if (params.get("lab_id")) {
      getAllReagentsFacilities({
        lab_id: params.get("lab_id"),
      });
    } else {
      getAllReagentsFacilities({});
    }
  }, [params.get("lab_id")]);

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
      <SelectLab
        setLabId={setLabId}
        onUpdateLab={onUpdateLab}
        placeholder="Select Lab"
        labId={labId}
        params={params}
      />
      <AutocompleteForSelectFacility
        facilitiesData={facilitiesData}
        setSelectFacility={setSelectFacility}
        selectFacility={selectFacility}
        onUpdateFacility={onUpdateFacility}
        placeholder="Select Facility"
        params={params}
      />
      <AutocompleteForSelectTests
        testsData={testsData}
        setSelectTests={setSelectTests}
        selectTests={selectTests}
        onUpdateTests={onUpdateTests}
        placeholder="Select Category"
        params={params}
      />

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
      {/* <Button
        onClick={() => {
          exportReagentsTestsTable(reagentsData);
        }}
        disabled={reagentsData?.length > 0 ? false : true}
        variant="contained"
        className="exportBtn"
      >
        Export as Excel
      </Button> */}
    </div>
  );
};
export default ReagentsFilters;
