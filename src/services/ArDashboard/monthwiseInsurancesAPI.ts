import { $fetch } from "@/lib/fetch";
import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";

export const monthwiseInsurancesAPI = async (queryParams: any) => {
  try {
    const { data, success } = await $fetch.get(
      "/insurance-ar/monthly-insurance-wise",
      queryParams
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};
