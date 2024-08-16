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
