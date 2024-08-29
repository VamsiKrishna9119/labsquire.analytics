import { $fetch } from "@/lib/fetch";
import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";

export const getInsuranceListAPI = async (params: any) => {
  try {
    const { success, data } = await $fetch.get("/insurance-ar", params);
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const updateTargetAmountAPI = async (params: any) => {
  try {
    const { success, data } = await $fetch.put("/insurance-ar/targets", params);
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};
