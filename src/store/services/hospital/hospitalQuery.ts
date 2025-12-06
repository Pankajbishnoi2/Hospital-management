import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const hospitalApi = createApi({
    reducerPath: "hospitalApi",
    baseQuery: baseQuery,
    endpoints: (builder) => ({

        createHospital: builder.mutation<any, any>({
            query: (data) => {
                return {
                    url: "/hospital",
                    method: "post",
                    body: data
                }
            }
        }),

    })
})


export const {

    useCreateHospitalMutation,


} = hospitalApi

export default hospitalApi; 