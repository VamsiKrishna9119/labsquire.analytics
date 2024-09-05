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
export const getSingleViewOrderIdAPI = async (order_id:any) => {
  try {
    const { data, success } = await $fetch.get(`/lab-kit-orders/${order_id}`);
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const upadateIdByStatusAPI = async(orderid:any,body:any)=>{
  try {
    const { data, success } = await $fetch.patch(
      `/lab-kit-orders/${orderid}/status`, 
       body
    );
    if (!success) {
      return handleAPIErrorResponse(data);
    }
    return data;
  } catch (err) {
    throw err;
  }
}
export const addTestKitOrderAPI = async (body: any) => {
  try {
    const { data, success } = await $fetch.post(`/lab-kit-orders`, body);
    if (!success) {
      return handleAPIErrorResponse(data)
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

export const getSingleKitOrderAPI = async (order_id:any) => {
  try {
    const { data, success } = await $fetch.get(`/lab-kit-orders/${order_id}`);
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const UpdateSingleOrderAPI = async (order_id: any,body:any) => {
  try {
    const { data, success } = await $fetch.patch(`/lab-kit-orders/${order_id}`,body);
    if (!success) {
      return handleAPIErrorResponse(data)
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const getTestKitsItemsAPI = async () => {
  try {
    const { data, success } = await $fetch.get(`/lab-kit-items`);
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const getAllKitsItemsAPI = async (
  queryParams: any
) => {
  try {
    const { data, success } = await $fetch.get(`/lab-kit-items`,queryParams);
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const getAllTestOrdersExportAPI = async (queryParams:any) => {
  try {
    const response= await fetch(`${process.env.NEXT_PUBLIC_API_URL}/lab-kit-orders/labKit/order/export`);
     if(response.status == 200 || response.status == 201){
      return await response.text();
    }else{
      throw await response.json()
     }
   } catch (err: any) {
    console.log(err);
  }
};

export const deleteKitItemAPI = async (deleteItemID: string) => {
  try {
    const { data, success } = await $fetch.delete(
      `/lab-kit-items/${deleteItemID}`
    );
    if (!success) {
      return handleAPIErrorResponse;
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const addKitItemAPI = async (body: any) => {
  try {
    const { data, success } = await $fetch.post(`/lab-kit-items`, body);
    if (!success) {
      return handleAPIErrorResponse(data)
    }
    return data;
  } catch (err: any) {
    console.log(err);
  }
};

export const upadateKitItemIdAPI = async( updateItemID:string,body:any)=>{
  try {
    const { data, success } = await $fetch.patch(
      `/lab-kit-items/${updateItemID}`,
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
export const getAllSearchItemsAPI = async (
  page: string,
  limit: string,
 queryParams: any
) => {
 try {
   const { data, success } = await $fetch.get(
     `/lab-kit-items/orders/${page}/${limit}`,
     queryParams
   );
   if (!success) {
     return handleAPIErrorResponse;
   }
   return data;
 } catch (err: any) {
   console.log(err);
 }
}
