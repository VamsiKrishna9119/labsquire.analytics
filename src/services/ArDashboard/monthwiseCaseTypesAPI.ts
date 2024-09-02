import { $fetch } from "@/lib/fetch";
import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";

export const monthwiseCaseTypesAPI = async (queryParams: any) => {
  try {
    const { data, success } = await $fetch.get(
      "/patient-claim-payments/monthly-case-type-wise",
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
