import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const serviceTypeApi = createApi({
    reducerPath: "serviceTypeApi",
    baseQuery: baseQuery,
    endpoints: (builder) => ({
        getServiceType: builder.query<any, void>({
            query: () => "/service/type"
        }),
        createServiceType: builder.mutation<any, any>({
            query: (data) => {
                return {
                    url: "/service/type",
                    method: "post",
                    body: data
                }
            }
        }),
        deleteServiceType: builder.mutation<any, number>({
            query: (id) => {
                return {
                    url: `/service/type/${id}`,
                    method: "delete"
                }
            }
        }),
        getServiceTypeById: builder.query<any,number>({
            query: (id)=>{
                return{
                    url:`/service/type/${id}`,
                }
            }
        }),
        updateServiceType: builder.mutation<any,{ id: number; name: string; status: boolean }>({
            query:({id,...values})=>{
                return{
                    url:`/service/type/${id}`,
                    method:"put",
                    body:values
                }
            }
        })
    })
})


export const {
    useGetServiceTypeQuery,
    useGetServiceTypeByIdQuery,
    useDeleteServiceTypeMutation,
    useUpdateServiceTypeMutation,
    useCreateServiceTypeMutation

} = serviceTypeApi

export default serviceTypeApi; 