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

export const updateSalesRepsSalariesAPI = async (body: any, id: string) => {
    try {
        const { success, data } = await $fetch.patch(
            `/sales-reps-salaries/${id}`,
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