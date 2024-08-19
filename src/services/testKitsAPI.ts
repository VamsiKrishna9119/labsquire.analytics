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
}
export const addTestKitOrderAPI = async (body: any) => {
  try {
    const { data, success } = await $fetch.post(`/lab-kit-orders`, body);
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const deleteKitOrderAPI = async (order_id: string) => {
  try {
    const { data, success } = await $fetch.delete(
      `/lab-kit-orders/${order_id}`
    );
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const getSalesRepIDsAPI = async () => {
  try {
    const { data, success } = await $fetch.get(`/sales-reps`);
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const getAllFacilityIDsAPI = async (queryParams: any) => {
  try {
    const { data, success } = await $fetch.get(`/facilities`, queryParams);
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const singleOrderAPI = async (order_id: any) => {
  try {
    const { data, success } = await $fetch.get(`/lab-kit-orders/${order_id}`);
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};
