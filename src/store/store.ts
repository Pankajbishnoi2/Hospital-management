import { combineReducers, configureStore } from "@reduxjs/toolkit";
import patientApi from "./services/patient/petientQuery";
import loginApi from "./services/login/loginQuery";
import employeeApi from "./services/employee/employeeQuery";
import serviceTypeApi from "./services/service/serviceTypeQuery";
import serviceApi from "./services/service/serviceQuery";
import opdApi from "./services/opd/opdQuery";
import employeeTypeApi from "./services/employee/employeeTypeQuery";
import hospitalApi from "./services/hospital/hospitalQuery";
import changePasswordApi from "./services/password/changePasswordQuery";

const rootReducer = combineReducers({
    [patientApi.reducerPath]:patientApi.reducer,
    [loginApi.reducerPath]:loginApi.reducer,
    [employeeApi.reducerPath]:employeeApi.reducer,
    [serviceTypeApi.reducerPath]:serviceTypeApi.reducer,
    [serviceApi.reducerPath]:serviceApi.reducer,
    [opdApi.reducerPath]:opdApi.reducer,
    [employeeTypeApi.reducerPath]:employeeTypeApi.reducer,
    [hospitalApi.reducerPath]:hospitalApi.reducer,
    [changePasswordApi.reducerPath]:changePasswordApi.reducer

})

const store = configureStore({
    reducer:rootReducer,
    middleware:(getDefaultMiddleware)=> getDefaultMiddleware().concat(
        patientApi.middleware,
        loginApi.middleware,
        employeeApi.middleware,
        serviceTypeApi.middleware,
        serviceApi.middleware,
        opdApi.middleware,
        employeeTypeApi.middleware,
        hospitalApi.middleware,
        changePasswordApi.middleware,
        

    )
})


export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
export default store;