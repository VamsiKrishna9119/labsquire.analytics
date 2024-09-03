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
  const [reagentsData, setReagentsData] = useState<any[]>([]);
  const [dateFilterDefaultValue, setDateFilterDefaultValue] = useState<any>();
  const [selectTests, setSelectTests] = useState<any>(null);

  const getReagentsTests = async ({
    test,
    category,
    from_date,
    to_date,
    lab_id,
    hospital_id,
  }: any) => {
    setLoading(true);
    console.log(hospital_id,"hospital_id");
    
    try {
      let queryParams: any = {};
      if (test?.length) {
        queryParams["test"] = test;
      }
      if (category) {
        queryParams["category"] = category;
      }
      if (lab_id) {
        queryParams["lab_id"] = lab_id;
      }
      if (from_date) {
        queryParams["from_date"] = from_date;
      }
      if (to_date) {
        queryParams["to_date"] = to_date;
      }
      if (hospital_id) {
        queryParams["hospital_id"] = hospital_id;
      }
      if (Object.values(queryParams)?.length) {
        const response = await getAllReagentsTestsAPI(queryParams);
        let newParams: any = {};
        if (test?.length) {
          newParams["test"] = test;
        }
        if (category) {
          newParams["category"] = category;
        }
        if (lab_id) {
          newParams["lab_id"] = lab_id;
        }
        if (from_date) {
          newParams["from_date"] = from_date;
        }
        if (to_date) {
          newParams["to_date"] = to_date;
        }
        if (hospital_id) {
          queryParams["hospital_id"] = hospital_id;
        }

        let queryString = prepareURLEncodedParams("", queryParams);
        console.log(queryString,'queryString');
        router.replace(`${pathname}${queryString}`);
        if (response.status == 200 || response.status == 201) {
          setReagentsData(response?.data);
        }
      } else {
        setReagentsData([]);
        let queryString = prepareURLEncodedParams("", queryParams);
        console.log(queryString,'queryString');
        
        router.replace(`${pathname}${queryString}`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      params?.get("from_date") ||
      params?.get("to_date") ||
      params?.getAll("test[]") ||
      params?.get("lab_id") ||
      params?.get("category") ||
      params?.get("hospital_id")
    ) {
      getReagentsTests({
        from_date: params?.get("from_date") ? params?.get("from_date") : "",
        to_date: params?.get("to_date") ? params?.get("to_date") : "",
        test: params?.getAll("test[]") ? params?.getAll("test[]") : undefined,
        lab_id: params?.get("lab_id") ? params?.get("lab_id") : "",
        category: params?.get("category") ? params?.get("category") : "",
        hospital_id:params?.get("hospital_id") ? params?.get("hospital_id") : "",
      });
    }
  }, []);

  return (
    <div id="reagentsResults" className={"reagentsTestsDashboard"}>
      <div className="reagentsContainer">
        <div className="navActionsBlock">
          <h2 className="tableHeading">{"Reagents Tests"}</h2>
          <ReagentsFilters
            setDateFilterDefaultValue={setDateFilterDefaultValue}
            dateFilterDefaultValue={dateFilterDefaultValue}
            getReagentsTests={getReagentsTests}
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
};
export default Reagents;
