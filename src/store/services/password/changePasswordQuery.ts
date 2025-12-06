import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const changePasswordApi = createApi({
    reducerPath: "changePasswordApi",
    baseQuery: baseQuery,
    endpoints: (builder) => ({

        createPassword: builder.mutation<any, any>({
            query: (data) => {
                return {
                    url: "/employee/change-password",
                    method: "post",
                    body: data
                }
            }
        }),

    })
})


export const {

    useCreatePasswordMutation,


} = changePasswordApi

export default changePasswordApi; 