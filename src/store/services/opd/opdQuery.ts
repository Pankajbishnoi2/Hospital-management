import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const opdApi = createApi({
    reducerPath: "opdApi",
    baseQuery: baseQuery,
    endpoints: (builder) => ({
        getOpd: builder.query<any, void>({
            query: () => "/opd"
        }),
        createOpd: builder.mutation<any, any>({
            query: (data) => {
                return {
                    url: "/opd",
                    method: "post",
                    body: data
                }
            }   
        })
    })
})


export const {
    useGetOpdQuery,
    useCreateOpdMutation

} = opdApi

export default opdApi; 