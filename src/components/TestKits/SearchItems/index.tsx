"use client"
import { prepareURLEncodedParams } from '@/components/utils/prepareUrlEncodedParams';
import { addSerial } from '@/lib/Pipes/addSerial';
import { getAllSearchItemsAPI } from '@/services/testKitsAPI';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const SearchItems = () => {
    const[loading,setLoading]=useState(false)
    const[paginationDetails,setPaginationDetails]=useState({});
    const[searchItemData,setSearchItemsData]=useState([]);

    const params = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const getAllSearchItems = async ({
        page = params.get("page") as string,
        limit = params.get("limit") as string,
        fromDate= params.get("fromDate") as string,
        toDate= params.get("toDate") as string,
        dateField= params.get("dateFeild") as string,
        labKitId= params.get("labKitId") as string,
        orderBy = params.get("order_by") as string,
        orderType = params.get("order_type") as string,
        search_string = params.get("search_string") as string,
      }: Partial<testKitTypeProps>) => {
        setLoading(true);
        try {
          let queryParams: any = {
              page: page ? page : 1,
              limit: limit ? limit : 10,
          };
          if (fromDate) {
            queryParams["fromDate"] = fromDate;
          }
          if (toDate) {
            queryParams["toDate"] = toDate;
          }
          if (dateField) {
            queryParams["dateFeild"] = dateField;
          }
          if (labKitId) {
            queryParams["labKitId"] = labKitId;
          }
          if (orderBy) {
            queryParams["order_by"] = orderBy;
          }
          if (orderType) {
            queryParams["order_type"] = orderType;
          }
          if (search_string) {
            queryParams["search_string"] = search_string;
          }
    
          let queryString = prepareURLEncodedParams("", queryParams);
          router.push(`${pathname}${queryString}`);
          const response = await getAllSearchItemsAPI(
            queryParams.page ||1,
            queryParams.limit ||10,
            queryParams
          );
          if (response.status !== 200) {
          } else {
            const { data, ...rest } = response;
            const modifieData = addSerial(
              response.data,
              queryParams.page,
              response.data?.length
            );
            setSearchItemsData(modifieData);
            setPaginationDetails(rest);
          }
        } catch (err: any) {
          console.log(err);
        } finally {
          setLoading(false);
        }
      };
      useEffect(() => {
       getAllSearchItems({})
      }, []);    
  return (
    <div>   
    </div>
  )
}

export default SearchItems
