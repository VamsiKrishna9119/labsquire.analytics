import { $fetch } from "@/lib/fetch";
import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";

export const monthwiseDashboardAPI = async (queryParams: any) => {
  try {
    const { data, success } = await $fetch.get(
      "/patient-claim-payments/month-wise",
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
