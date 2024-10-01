import { handleAPIErrorResponse } from "@/lib/httpErrorHandler";
import { $globalFetch } from "@/lib/labsquireFetch";
import { $LabsquireFetch } from "@/lib/labsquireFetch";

export const getAllPatientResultsAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      "/patient-results",
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const getSinglePatientResultAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      `/patient-results/details`,
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const getAllPatientNamesAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      "/patient-results/tests",
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const getAllToxicologyPatientResultsAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      "/toxicology-results",
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const getAllToxicologyPatientRangesAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      "/toxicology-results/config",
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const getAllPatientDetailsAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      "/patient-results/details",
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};
export const getAllPatientDetailsOfToxiAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      "/toxicology-results/patient-details",
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const getAllReagentsTestsAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      "/clinical-chemistry-reagents",
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const getAllTestsAPI = async () => {
  try {
    const { success, data } = await $globalFetch.get("/clinical-chemistry-reagents/tests");
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const getAllReagentsFacilitiesAPI = async (params: any) => {
  try {
    const { success, data } = await $globalFetch.get(
      "/clinical-chemistry-reagents/hospitals",
      params
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
};