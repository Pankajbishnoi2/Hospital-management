import {fetchBaseQuery} from '@reduxjs/toolkit/query'

export const  baseQuery = fetchBaseQuery({
    baseUrl:"https://api-hospital.codedonor.in/api",
    prepareHeaders: (headers)=>{
        const token = localStorage.getItem("token");
        if(token)
        {
            headers.set("Authorization", `Bearer ${token}`)
        }
        return headers;
    }

});
