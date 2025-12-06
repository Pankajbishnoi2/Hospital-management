import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const employeeTypeApi = createApi({
    reducerPath: "employeeTypeApi",
    baseQuery: baseQuery,
    endpoints: (builder) => ({
        getEmployeeType: builder.query<any, void>({
            query: () => "/employee/type"
        })
    })
})


export const {
    useGetEmployeeTypeQuery

} = employeeTypeApi

export default employeeTypeApi; 