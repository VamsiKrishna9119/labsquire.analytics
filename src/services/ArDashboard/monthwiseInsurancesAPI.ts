import { $fetch } from "@/lib/fetch";
import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";

export const monthwiseInsurancesAPI = async (queryParams: any) => {
  try {
    const { data, success } = await $fetch.get(
      "/patient-claim-payments/monthly-insurance-wise",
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
