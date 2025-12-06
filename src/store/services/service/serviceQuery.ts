import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const serviceApi = createApi({
    reducerPath: "serviceApi",
    baseQuery: baseQuery,
    endpoints: (builder) => ({
        getService: builder.query<any, void>({
            query: () => "/service"
        }),
        createService: builder.mutation<any, any>({
            query: (data) => {
                return {
                    url: "/service",
                    method: "post",
                    body: data
                }
            }
        }),
        deleteService: builder.mutation<any, number>({
            query: (id) => {
                return {
                    url: `/service/${id}`,
                    method: "delete"
                }
            }
        }),
        getServiceById: builder.query<any,number>({
            query: (id)=>{
                return{
                    url:`/service/${id}`,
                }
            }
        }),
        updateService: builder.mutation<any,{id:number,values:any}>({
            query:({id,values})=>{
                return{
                    url:`/service/${id}`,
                    method:"put",
                    body:values
                }
            }
        })
    })
})


export const {
    useGetServiceQuery,
    useGetServiceByIdQuery,
    useDeleteServiceMutation,
    useUpdateServiceMutation,
    useCreateServiceMutation

} = serviceApi

export default serviceApi; 