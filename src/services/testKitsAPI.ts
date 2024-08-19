import { $fetch } from "@/lib/fetch";
import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";

export const getAllTestKitsAPI = async (
  page: string,
  limit: string,
  queryParams: any
) => {
  try {
    const { data, success } = await $fetch.get(
      `/lab-kit-orders/${page}/${limit}`,
      queryParams
    );
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const upadateIdByStatusAPI = async(orderid:any,body:any)=>{
  try {
    const { data, success } = await $fetch.patch(
      `/lab-kit-orders/${orderid}/status`, 
       body
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};
