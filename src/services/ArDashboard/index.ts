import { $fetch } from "@/lib/fetch";
import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";
export const monthwiseInsurancePaymentsAPI = async (queryParams: any) => {
  try {
    const { data, success } = await $fetch.get(
      "/insurance-ar/month-payments",
      queryParams
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err: any) {
    console.error(err);
  }
};
