import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const patientApi = createApi({
    reducerPath: "patientApi",
    baseQuery: baseQuery,
    endpoints: (builder) => ({
        getPatient: builder.query<any, void>({
            query: () => "/patient"
        }),
        createPatient: builder.mutation<any, any>({
            query: (data) => {
                return {
                    url: "/patient",
                    method: "post",
                    body: data
                }
            }
        }),
        deletePatient: builder.mutation<any, number>({
            query: (id) => {
                return {
                    url: `/patient/${id}`,
                    method: "delete"
                }
            }
        }),
        getPatientById: builder.query<any,number>({
            query: (id)=>{
                return{
                    url:`/patient/${id}`,
                }
            }
        }),
        updatePatient: builder.mutation<any,{id:number,values:any}>({
            query:({id,values})=>{
                return{
                    url:`/patient/${id}`,
                    method:"put",
                    body:values
                }
            }
        })
    })
})


export const {
    useGetPatientQuery,
    useCreatePatientMutation,
    useDeletePatientMutation,
    useGetPatientByIdQuery,
    useUpdatePatientMutation

} = patientApi

export default patientApi; 