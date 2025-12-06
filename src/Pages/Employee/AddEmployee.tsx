// import { Field, Formik, Form } from 'formik'
// import { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { toast } from 'react-toastify';
// interface EmployeeUpdate {
//     firstName: string,
//     lastName: string,
//     mobileNo: number,
//     alterNetMobileNo: number,
//     emailId: string,
//     password: string,
//     gender: string,
//     dataOfJoin: string,
//     dataOfBirth: string,
//     employeeTypeId: string
// }
// export default function AddEmployee() {
//     const navigate = useNavigate();

//     const params = useParams();
//     const employeeId = params.id;

//     console.log('Employee ID:', employeeId);
//     const [id, setId] = useState<number>();
//     console.log(params)
//     console.log(id)

//     useEffect(() => {
//         if (params) {
//             setId(Number(params.id))
//             if (id) {
//                 GetEmployeeById(id);
//             }
//         }
//     }, [params])

//     const [employeeById, setEmployeeById] = useState<EmployeeUpdate>();

//     const GetEmployeeById = async (id: number) => {
//         const token = localStorage.getItem("token")
//         const response = await fetch("https://projects-api-prd-v1.codedonor.in/api/employee/" + id, {
//             headers: {
//                 "content-type": "application/json",
//                 "Authorization": `Bearer ${token}`
//             },
//         })
//         const data = await response.json();
//         setEmployeeById(data.data);
//     }

//     const AddEmployee = async (values: any, resetForm: any) => {
//         const token = localStorage.getItem("token")
//         if (id) {
//             const response = await fetch("https://projects-api-prd-v1.codedonor.in/api/employee/"+id, {
//                 method: "Put",
//                 headers: {
//                     "content-type": "application/json",
//                     "Authorization": `Bearer ${token}`
//                 },
//                 body: JSON.stringify(values)
//             })
//             if (response.status == 200) {
//                 toast("Employee Updated successfully")
//                 resetForm();
//                 navigate("/employeelist")
//             }
//         }
//         else {
//             const response = await fetch("https://projects-api-prd-v1.codedonor.in/api/employee/create", {
//                 method: "post",
//                 headers: {
//                     "content-type": "application/json",
//                     "Authorization": `Bearer ${token}`
//                 },
//                 body: JSON.stringify(values)
//             })
//             if (response.status == 200) {
//                 toast("Employee added successfully")
//                 resetForm();
//                 navigate("/employeelist")
//             }
//         }
//     }

//     return (
//         <>
//             <br />
// <Formik
//     enableReinitialize
//     initialValues={{
//         firstName: employeeById?.firstName ?? "",
//         lastName: employeeById?.lastName ?? "",
//         mobileNo: employeeById?.mobileNo ?? 0,
//         alterNetMobileNo: employeeById?.alterNetMobileNo ?? 0,
//         emailId: employeeById?.emailId ?? "",
//         password: employeeById?.password ?? "",
//         gender: employeeById?.gender ?? "",
//         dataOfJoin: employeeById?.dataOfJoin ?? "",
//         dataOfBirth: employeeById?.dataOfBirth ?? "",
//         employeeTypeId: employeeById?.employeeTypeId ?? 0
//     }}
//     onSubmit={(values, { resetForm }) => {
//         const isValidDate = (dateStr: string) => {
//             const date = new Date(dateStr);
//             return !isNaN(date.getTime());
//         };

//         const formattedValues = {
//             ...values,
//             mobileNo: values.mobileNo.toString(),
//             alterNetMobileNo: values.alterNetMobileNo.toString(),
//             dataOfBirth: isValidDate(values.dataOfBirth) ? new Date(values.dataOfBirth).toISOString() : null,
//             dataOfJoin: isValidDate(values.dataOfJoin) ? new Date(values.dataOfJoin).toISOString() : null,
//             command: "string"
//         };

//         console.log("Formatted Values: ", formattedValues);
//         AddEmployee(formattedValues, resetForm);
//     }}>

//                 {
//                     () => (

//                         <Form >
//                             <div className='grid grid-cols-1 md:grid-cols-2 pl-32  '>

//                                 <div>
//                                     <span className='m-4 font-medium'>
//                                         First Name
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='firstName'
//                                         type='text'
//                                         placeholder='Enter First Name'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4 '
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>
//                                         Last Name
//                                     </span>

//                                     <br />
//                                     <Field
//                                         name='lastName'
//                                         type='text'
//                                         placeholder='Enter Last Name'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Email
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='emailId'
//                                         type='email'
//                                         placeholder='Enter Email'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Mobile No.
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='mobileNo'
//                                         type='number'
//                                         placeholder='Enter Mobile No.'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         AlterNet Mobile No.
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='alterNetMobileNo'
//                                         type='number'
//                                         placeholder='Enter  AlterNet Mobile No.'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         DOB
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='dataOfBirth'
//                                         type='date'
//                                         placeholder='Enter DOB'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Employee Type
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='employeeTypeId'
//                                         type='text'
//                                         placeholder='Enter Employee Type'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         DOJ
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='dataOfJoin'
//                                         type='date'
//                                         placeholder='Enter DOJ'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 {/* <div>
//                                     <span className='m-4 font-medium'>

//                                         Code
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name=''
//                                         type='code'
//                                         placeholder='Enter Code'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div> */}
//                                 <div>
//                                     <span className='font-semibold text-2xl'>Gender</span>
//                                     <div className='flex items-center space-x-10'>
//                                         <Field type="radio" name="gender" value="Male" /> Male
//                                         <Field type="radio" name="gender" value="Female" /> Female
//                                         <Field type="radio" name="gender" value="Other" /> Other
//                                     </div>

//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Password
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='password'
//                                         type='password'
//                                         placeholder='Enter Password'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div className='pl-40'>
//                                     <button className='bg-teal-500 w-40 h-10 rounded-lg' type='submit'>{id?"Update":"Submit"}</button>
//                                 </div>

//                             </div>


//                         </Form>
//                     )
//                 }
//             </Formik>
//         </>
//     )
// }






// import { Field, Formik, Form } from 'formik'
// import BaseUrl from '../../store/baseUrl/BaseUrl'
// import { toast } from 'react-toastify'
// import { useNavigate } from 'react-router-dom'

// export default function AddEmployee() {
//     const navigate = useNavigate();
//     const addemployee = async(values:any)=>{
//         try{
//         const response = await BaseUrl.post("/employee/create",values) 
//         if(response.status==200)
//         {
//             toast.success("Employe Added Successfully")
//              navigate("/employeelist")
//         }
//     }catch(err)
//     {
//         toast.error("Failed to Add Employee")

//     }
//     }

//     return (
//         <>
//             <br />
//             <Formik
//                 enableReinitialize
//                 initialValues={{
//                     firstName: "",
//                     lastName: "",
//                     mobileNo: 0,
//                     alterNetMobileNo:0,
//                     emailId: "",
//                     password: "",
//                     gender:"",
//                     dataOfJoin: "",
//                     dataOfBirth: "",
//                     employeeTypeId:  0
//                 }}
//                 onSubmit={(values) => {
//                     const isValidDate = (dateStr: string) => {
//                         const date = new Date(dateStr);
//                         return !isNaN(date.getTime());
//                     };

//                     const formattedValues = {
//                         ...values,
//                         mobileNo: values.mobileNo.toString(),
//                         alterNetMobileNo: values.alterNetMobileNo.toString(),
//                         dataOfBirth: isValidDate(values.dataOfBirth) ? new Date(values.dataOfBirth).toISOString() : null,
//                         dataOfJoin: isValidDate(values.dataOfJoin) ? new Date(values.dataOfJoin).toISOString() : null,
//                         command: "string"
//                     };

//                     console.log("Formatted Values: ", formattedValues);
//                     addemployee(formattedValues);
//                 }}>


//                 {
//                     () => (

//                         <Form >
//                             <div className='grid grid-cols-1 md:grid-cols-2 pl-32  '>

//                                 <div>
//                                     <span className='m-4 font-medium'>
//                                         First Name
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='firstName'
//                                         type='text'
//                                         placeholder='Enter First Name'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4 '
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>
//                                         Last Name
//                                     </span>

//                                     <br />
//                                     <Field
//                                         name='lastName'
//                                         type='text'
//                                         placeholder='Enter Last Name'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Email
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='emailId'
//                                         type='email'
//                                         placeholder='Enter Email'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Mobile No.
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='mobileNo'
//                                         type='number'
//                                         placeholder='Enter Mobile No.'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         AlterNet Mobile No.
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='alterNetMobileNo'
//                                         type='number'
//                                         placeholder='Enter  AlterNet Mobile No.'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         DOB
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='dataOfBirth'
//                                         type='date'
//                                         placeholder='Enter DOB'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Employee Type
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='employeeTypeId'
//                                         type='text'
//                                         placeholder='Enter Employee Type'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         DOJ
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='dataOfJoin'
//                                         type='date'
//                                         placeholder='Enter DOJ'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>

//                                 <div>
//                                     <span className='font-semibold text-2xl'>Gender</span>
//                                     <div className='flex items-center space-x-10'>
//                                         <Field type="radio" name="gender" value="Male" /> Male
//                                         <Field type="radio" name="gender" value="Female" /> Female
//                                         <Field type="radio" name="gender" value="Other" /> Other
//                                     </div>

//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Password
//                                     </span>
//                                     <br />
//                                     <Field
//                                         name='password'
//                                         type='password'
//                                         placeholder='Enter Password'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div className='pl-40'>
//                                     <button className='bg-teal-500 w-40 h-10 rounded-lg' type='submit'>submit</button>
//                                 </div>

//                             </div>


//                         </Form>
//                     )
//                 }
//             </Formik>
//         </>
//     )
// }











import { Field, Formik, Form } from 'formik'
import { toast } from 'react-toastify'
import { useNavigate, useParams } from 'react-router-dom'
import { useCreateEmployeeMutation, useGetEmployeeByIdQuery, useUpdateEmployeeMutation } from '../../store/services/employee/employeeQuery'
import { useEffect, useState } from 'react'
import { useGetEmployeeTypeQuery } from '../../store/services/employee/employeeTypeQuery'

export default function AddEmployee() {
    const navigate = useNavigate()
    const { data } = useGetEmployeeTypeQuery()
    const [employee] = useCreateEmployeeMutation()
    const [EmployeeUpdate] = useUpdateEmployeeMutation()
    const params = useParams()
    const employeeId = params.id
    const [id, setId] = useState<number>(0)
    const employeeType = data?.data

    useEffect(() => {
        setId(Number(employeeId))
    }, [])

    const { data: employeeUpdate } = useGetEmployeeByIdQuery(id, {
        skip: !id,
    })

    const addEmployee = async (values: any) => {
        if (id) {
            try {
                const response = await EmployeeUpdate({ id: id, values: values })
                if (response.data.code == 200) {
                    toast.success("Employee Updated")
                    navigate("/employeelist")
                }
            } catch (err) {
                toast.error("Failed to Add Employee")
            }
        } else {
            try {
                const response = await employee(values)
                if (response.data.code == 200) {
                    toast.success("Employee Added")
                    navigate("/employeelist")
                }
            } catch (err) {
                toast.error("Failed to Add Employee")
            }
        }
    }

    return (
        <Formik
            initialValues={{
                firstName: employeeUpdate?.firstName ?? "",
                lastName: employeeUpdate?.lastName ?? "",
                mobileNo: employeeUpdate?.mobileNo ?? 0,
                alterNetMobileNo: employeeUpdate?.alterNetMobileNo ?? 0,
                emailId: employeeUpdate?.emailId ?? "",
                password: employeeUpdate?.password ?? "",
                gender: employeeUpdate?.gender ?? "",
                dataOfJoin: employeeUpdate?.dataOfJoin ?? "",
                dataOfBirth: employeeUpdate?.dataOfBirth ?? "",
                employeeTypeId: employeeUpdate?.employeeTypeId ?? 0
            }}enableReinitialize
            onSubmit={(values) => {
                const isValidDate = (dateStr: string) => {
                    const date = new Date(dateStr)
                    return !isNaN(date.getTime())
                }

                const formattedValues = {
                    ...values,
                    mobileNo: values.mobileNo.toString(),
                    alterNetMobileNo: values.alterNetMobileNo.toString(),
                    dataOfBirth: isValidDate(values.dataOfBirth) ? new Date(values.dataOfBirth).toISOString() : null,
                    dataOfJoin: isValidDate(values.dataOfJoin) ? new Date(values.dataOfJoin).toISOString() : null,
                    command: "string"
                }

                addEmployee(formattedValues)
            }}
        >
            {() => (
                <Form>
                    <div className='grid grid-cols-1 md:grid-cols-2 pl-32'>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>First Name</span>
                            <Field
                                name='firstName'
                                type='text'
                                placeholder='Enter First Name'
                                className='w-11/12 border-2 rounded-lg p-3'
                            />
                        </div>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>Last Name</span>
                            <Field
                                name='lastName'
                                type='text'
                                placeholder='Enter Last Name'
                                className='w-11/12 border-2 rounded-lg p-3'
                            />
                        </div>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>Email</span>
                            <Field
                                name='emailId'
                                type='email'
                                placeholder='Enter Email'
                                className='w-11/12 border-2 rounded-lg p-3'
                            />
                        </div>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>Mobile No.</span>
                            <Field
                                name='mobileNo'
                                type='number'
                                placeholder='Enter Mobile No.'
                                className='w-11/12 border-2 rounded-lg p-3'
                            />
                        </div>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>AlterNet Mobile No.</span>
                            <Field
                                name='alterNetMobileNo'
                                type='number'
                                placeholder='Enter AlterNet Mobile No.'
                                className='w-11/12 border-2 rounded-lg p-3'
                            />
                        </div>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>DOB</span>
                            <Field
                                name='dataOfBirth'
                                type='date'
                                className='w-11/12 border-2 rounded-lg p-3'
                            />
                        </div>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>Employee Type</span>
                            <Field
                                name='employeeTypeId'
                                as='select'
                                className='w-11/12 border-2 rounded-lg p-3'
                            >
                                <option value="">Select Service Type</option>
                                {employeeType?.map((items: any) => (
                                    <option value={items.id} key={items.id}>{items.name}</option>
                                ))}
                            </Field>
                        </div>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>DOJ</span>
                            <Field
                                name='dataOfJoin'
                                type='date'
                                className='w-11/12 border-2 rounded-lg p-3'
                            />
                        </div>
                        <div className='mb-4'>
                            <span className='font-semibold text-2xl block mb-2'>Gender</span>
                            <div className='flex items-center space-x-10'>
                                <Field type="radio" name="gender" value="Male" /> Male
                                <Field type="radio" name="gender" value="Female" /> Female
                                <Field type="radio" name="gender" value="Other" /> Other
                            </div>
                        </div>
                        <div className='mb-4'>
                            <span className='m-4 font-medium block mb-2'>Password</span>
                            <Field
                                name='password'
                                type='password'
                                placeholder='Enter Password'
                                className='w-11/12 border-2 rounded-lg p-3'
                            />
                        </div>
                        <div className='pl-40 mt-4'>
                            <button className='bg-teal-500 w-40 h-10 rounded-lg text-white' type='submit'>
                                {id ? "Update" : "Submit"}
                            </button>
                        </div>
                    </div>
                </Form>
            )}
        </Formik>
    )
}
