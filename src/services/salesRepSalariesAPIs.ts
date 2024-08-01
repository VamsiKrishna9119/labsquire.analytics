import { $fetch } from "@/lib/fetch";
import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";

export const getSalesRepSalariesAPI = async (params: any) => {
    try {
        const { success, data } = await $fetch.get(
            "/sales-reps-salaries", params
        );
        if (!success) {
            return handleAPIErrorResponse(data);
        }
        return data;
    } catch (err) {
        throw err;
    }
};