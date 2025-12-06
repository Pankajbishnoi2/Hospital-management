import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const employeeApi = createApi({
    reducerPath: "employeeApi",
    baseQuery: baseQuery,
    endpoints: (builder) => ({
        getEmployee: builder.query<any, void>({
            query: () => "/employee"
        }),
        createEmployee: (builder).mutation<any, any>({
            query: (data) => {
                return {
                    url: "/employee/create",
                    method: "post",
                    body: data
                }
            }
        }),
        deleteEmployee: (builder).mutation<any, number>({
            query: (id) => {
                return {
                    url: `/employee/${id}`,
                    method: "delete"
                }
            }
        }),
        getEmployeeById: builder.query<any, number>({
            query: (id) => {
                return {
                    url: `/employee/${id}`,
                }
            }
        }),
        updateEmployee: builder.mutation<any, { id: number, values: any }>({
            query: ({ id, values }) => {
                return {
                    url: `/employee/${id}`,
                    method: "put",
                    body: values
                }
            }
        })
    })

})


export const {
    useGetEmployeeQuery,
    useCreateEmployeeMutation,
    useDeleteEmployeeMutation,
    useGetEmployeeByIdQuery,
    useUpdateEmployeeMutation
} = employeeApi

export default employeeApi;