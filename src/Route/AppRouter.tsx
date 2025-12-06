// // import React from 'react'
// import {  Route, Routes } from 'react-router-dom'
// import Login from '../Auth/Login'
// import Forgot from '../Auth/Forgot'
// // import Header from '../Components/Header'
// import Layout from '../Components/Layout'
// import Dashboard from '../Pages/Dashboard'
// import Setting from '../Pages/Setting/Setting'
// import AddService from '../Pages/Service/AddService'
// import ServiceList from '../Pages/Service/ServiceList'
// import AddEmployee from '../Pages/Employee/AddEmployee'
// import EmployeeList from '../Pages/Employee/EmployeeList'
// import AddPatient from '../Pages/Patient/AddPatient'
// import PatientList from '../Pages/Patient/PatientList'
// import OPDList from '../Pages/OPD/OPDList'
// import HospitalDetails from '../Pages/OPD/HospitalDetails'
// import OpdReport from '../Pages/OPD/OpdReport'
// import OpdMonthlyReport from '../Pages/OPD/OpdMonthlyReport'
// import OpdServiceReport from '../Pages/OPD/OpdServiceReport'
// import ChangePassword from '../Auth/ChangePassword'
// import Auth from '../Auth/Auth'
// import Signup from '../Auth/Signup'

// export default function AppRouter() {
//     return (
//         <>
//             {/* <BrowserRouter> */}
//                 <Routes>
//                     {/* <Route path='/login' element={<Login/>}/>
//                     <Route path='/' element={<Layout />}>
//                         <Route path='/dashboard' element={<Dashboard />} />
//                     </Route> */}
                    
//                     <Route
//                         element={Layout()}
//                         path='/'
//                     >
//                         <Route element={<Dashboard/>} path='/dashboard' />
//                         <Route element={<Setting/>} path='setting' />
//                         <Route element={<AddService/>} path='/addservice' />
//                         <Route element={<AddService/>} path='/addservice/:id' />
//                         <Route element={<ServiceList/>} path='/servicelist' />
//                         <Route element={<AddEmployee/>} path='/addemployee' />
//                         <Route element={<AddEmployee/>} path='/addemployee/:id' />
//                         <Route element={<EmployeeList/>} path='/employeelist' />
//                         <Route element={<AddPatient/>} path='/addpatient' />
//                         <Route element={<AddPatient/>} path='/addpatient/:id' />
//                         <Route element={<PatientList/>} path='/patientlist' />
//                         <Route element={<OPDList/>} path='/opdlist' />
//                         <Route element={<HospitalDetails/>} path='/hospitaldetails' />
//                         <Route element={<OpdReport/>} path='/opdreport' />
//                         <Route element={<OpdMonthlyReport/>} path='/opdmonthlyreport' />
//                         <Route element={<OpdServiceReport/>} path='/opdservicereport' />
//                         <Route element={<ChangePassword/>} path='/changepassword' />
//                     </Route>
//                     <Route element={<Login/>} path='/login' />
//                     <Route element={<Auth/>} path='/auth' />
//                     <Route element={<Signup/>} path='/signup' />
//                     <Route element={<Forgot/>} path='/forgot' />
//                     <Route />
//                 </Routes>
//             {/* </BrowserRouter> */}
//         </>
//     )
// }

























import { Route, Routes, Navigate } from 'react-router-dom'
import PrivateRoute from '../Auth/PrivateRoute'
import PublicRoute from '../Auth/PublicRoute'
import Login from '../Auth/Login'
import Signup from '../Auth/Signup'
import Forgot from '../Auth/Forgot'
import Auth from '../Auth/Auth'
import Layout from '../Components/Layout'
import Dashboard from '../Pages/Dashboard'
import Setting from '../Pages/Setting/Setting'
import AddService from '../Pages/Service/AddService'
import ServiceList from '../Pages/Service/ServiceList'
import AddEmployee from '../Pages/Employee/AddEmployee'
import EmployeeList from '../Pages/Employee/EmployeeList'
import AddPatient from '../Pages/Patient/AddPatient'
import PatientList from '../Pages/Patient/PatientList'
import OPDList from '../Pages/OPD/OPDList'
import HospitalDetails from '../Pages/OPD/HospitalDetails'
import OpdReport from '../Pages/OPD/OpdReport'
import OpdMonthlyReport from '../Pages/OPD/OpdMonthlyReport'
import OpdServiceReport from '../Pages/OPD/OpdServiceReport'
import ChangePassword from '../Auth/ChangePassword'
import CreateOpd from '../Pages/OPD/CreateOpd'

export default function AppRouter() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/auth" element={<Auth />} />
      </Route>

      {/* Private Routes */}
      <Route element={<PrivateRoute />}>
        <Route element={<Layout />} path="/">
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="setting" element={<Setting />} />
          <Route path="addservice" element={<AddService />} />
          <Route path="addservice/:id" element={<AddService />} />
          <Route path="servicelist" element={<ServiceList />} />
          <Route path="addemployee" element={<AddEmployee />} />
          <Route path="addemployee/:id" element={<AddEmployee />} />
          <Route path="employeelist" element={<EmployeeList />} />
          <Route path="addpatient" element={<AddPatient />} />
          <Route path="addpatient/:id" element={<AddPatient />} />
          <Route path="patientlist" element={<PatientList />} />
          <Route path="createopd" element={<CreateOpd />} />
          <Route path="opdlist" element={<OPDList />} />
          <Route path="hospitaldetails" element={<HospitalDetails />} />
          <Route path="opdreport" element={<OpdReport />} />
          <Route path="opdmonthlyreport" element={<OpdMonthlyReport />} />
          <Route path="opdservicereport" element={<OpdServiceReport />} />
          <Route path="changepassword" element={<ChangePassword />} />
        </Route>
      </Route>

      {/* Redirect unknown paths to /auth */}
      <Route path="*" element={<Navigate to="/auth" />} />

    </Routes>
  )
}
