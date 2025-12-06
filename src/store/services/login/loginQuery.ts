import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../BaseQuery";

const loginApi = createApi({
    reducerPath:"loginApi",
    baseQuery: baseQuery,
    endpoints:(builder)=>({
        loginUser:builder.mutation<any,{userName:string,password:string}>({
            query:({userName,password})=>{
                return {
                    url: "/employee/login",
                    method:"post",
                    body:{userName,password}
                }
            }
        })
    })
})


export const {
    useLoginUserMutation
}=loginApi

export default loginApi; 