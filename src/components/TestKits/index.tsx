"use client";
import { getAllTestKitsAPI } from "@/services/testKitsAPI";
import { useEffect, useState } from "react";
import TestKitsColumnTable from "./TestKitsColumnTable";
import { testKitCoulumns } from "./testkitcolumns";

export const TestKits = () => {
  const [testKitsData, setTestKitsData] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);
  const getAllTestKits = async () => {
    try {
      setLoading(true);
      const response = await getAllTestKitsAPI("1", "14");
      if (response.status !== 200) {
        console.log(response);
      } else {
        setTestKitsData(response.data);
      }
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const columns = [{}];

  useEffect(() => {
    getAllTestKits();
  }, []);
  return (
    <div>
      <h1>HI</h1>
      <TestKitsColumnTable
        data={testKitsData}
        loading={loading}
        columns={testKitCoulumns}
      />
    </div>
  );
};
