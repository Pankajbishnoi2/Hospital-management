// import { Field, Formik, Form } from 'formik'
// import { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom'
// import { toast } from 'react-toastify'

// interface PatientUpdate {
//     name: string,
//     gender: string,
//     dob: string,
//     maritalStatus: string,
//     mobileNo: number,
//     emailId: string,
//     address1: string,
//     address2: string,
//     city: string,
//     state: string
// }
// export default function AddPatient() {
//     const navigate = useNavigate();


//     const params = useParams();
//     const patientId = params.id
//     console.log("Patient ID: ", patientId)
//     const [id, setId] = useState<number>();
//     console.log(params)
//     console.log(id)

//     useEffect(() => {
//         if (params) {
//             setId(Number(params.id))
//             if (id) {
//                 GetPatientById(id)
//             }
//         }
//     }, [id])
//     const [patientById, setPatientById] = useState<PatientUpdate>()
//     console.log(patientById)
//     // debugger
//     const GetPatientById = async (id: number) => {
//         const token = localStorage.getItem("token")
//         const response = await fetch(`https://projects-api-prd-v1.codedonor.in/api/patient/${id}`, {
//             headers: {
//                 "content-type": "application/json",
//                 "Authorization": `Bearer ${token}`
//             }
//         })
//         const data = await response.json();
//         setPatientById(data?.data);
//     }

//     const addPatient = async (values: any) => {
//         const token = localStorage.getItem("token")
//         if (id) {
//             const response = await fetch("https://projects-api-prd-v1.codedonor.in/api/patient/" + params.id, {
//                 method: "put",
//                 headers: {
//                     "content-type": "application/json",
//                     "Authorization": `Bearer ${token}`
//                 },
//                 body: JSON.stringify(values)
//             })
//             if (response.status == 200) {
//                 toast("Patient Updated successfully")
//                 navigate("/patientlist")
//             }
//         }
//         else {
//             const response = await fetch("https://projects-api-prd-v1.codedonor.in/api/patient", {
//                 method: "post",
//                 headers: {
//                     "content-type": "application/json",
//                     "Authorization": `Bearer ${token}`
//                 },
//                 body: JSON.stringify(values)
//             })
//             if (response.status == 200) {
//                 toast("Patient added successfully")
//                 navigate("/patientlist")
//             }
//         }
//     }
//     console.log(patientById?.name)
//     return (
//         <>
//                   
//             <Formik
//                 initialValues={
//                     {
//                         name: patientById?.name ? patientById?.name : "",
//                         gender: patientById?.gender ?? "",
//                         dob: patientById?.dob ?? "",
//                         maritalStatus: patientById?.maritalStatus ?? "",
//                         mobileNo: patientById?.mobileNo ?? 0,
//                         emailId: patientById?.emailId ?? "",
//                         address1: patientById?.address1 ?? "",
//                         address2: patientById?.address2 ?? "",
//                         city: patientById?.city ?? "",
//                         state: patientById?.state ?? ""
//                     }
//                 }
//                 onSubmit={(values) => {
//                     addPatient(values)
//                 }}
//                 enableReinitialize>


//                 {
//                     () => (

//                         <Form >
//                             <div className='grid grid-cols-1 md:grid-cols-2 overflow-auto'>

//                                 <div>
//                                     <span className='m-4 font-medium'>
//                                         First Name
//                                     </span>
//                                           
//                                     <Field
//                                         name='name'
//                                         type='text'
//                                         placeholder='Enter First Name'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4 '
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Mobile No.
//                                     </span>
//                                           
//                                     <Field
//                                         name='mobileNo'
//                                         type='number'
//                                         placeholder='Enter Mobile No.'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         DOB
//                                     </span>
//                                           
//                                     <Field
//                                         name='dob'
//                                         type='date'
//                                         placeholder='Enter DOB'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Email
//                                     </span>
//                                           
//                                     <Field
//                                         name='emailId'
//                                         type='text'
//                                         placeholder='Enter email'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 {/* <div>
//                                     <span className='m-4 font-medium'>

//                                         Doctor
//                                     </span>
//                                           
//                                     <Field
//                                         name='maritalStatus'
//                                         type='text'
//                                         placeholder='Enter Doctor'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div> */}
//                                 {/* <div>
//                                     <span className='m-4 font-medium'>

//                                         Service
//                                     </span>
//                                           
//                                     <Field
//                                         name='username'
//                                         type='text'
//                                         placeholder='Enter Service'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div> */}
//                                 {/* <div>
//                                     <span className='m-4 font-medium'>

//                                         Date
//                                     </span>
//                                           
//                                     <Field
//                                         name='username'
//                                         type='date'
//                                         placeholder='Enter Date'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div> */}
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Address
//                                     </span>
//                                           
//                                     <Field
//                                         name='address1'
//                                         type='text'
//                                         placeholder='Enter Address'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         City
//                                     </span>
//                                           
//                                     <Field
//                                         name='city'
//                                         type='text'
//                                         placeholder='Enter City'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <div className='flex items-center space-x-10 mt-10 font-medium'>
//                                         <Field type="radio" name="gender" value="Male" /> Male
//                                         <Field type="radio" name="gender" value="Female" /> Female
//                                         <Field type="radio" name="gender" value="Other" /> Other
//                                     </div>

//                                 </div>
//                                 <div className='md:pl-40 pl-5 mt-20 ml-80'>
//                                     <button className='bg-teal-500 w-40 h-10 rounded-lg' type='submit'>{id ? "Update" : "Submit"}</button>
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
// import { useNavigate, useParams } from 'react-router-dom'
// import { useEffect, useState } from 'react';

// interface patient {
//     name: string,
//     gender: string,
//     dob: string,
//     maritalStatus: string,
//     mobileNo: 0,
//     emailId: string,
//     address1: string,
//     address: string,
//     city: string,
//     state: string,
//     id: number | undefined
// }
// export default function AddPatient() {
//     const navigate = useNavigate();

//     const params = useParams()
//     const patient = params.id
//     console.log(patient)
//     const [id, setId] = useState<number>()
//     useEffect(() => {
//         if (params) {
//             setId(Number(params.id))
//             if (id) {
//                 getPatient(id)
//             }
//         }
//     },[params])

//     const [patientById, setPatientById] = useState<patient>();
//     const getPatient = async (id: number) => {
//         const response = await BaseUrl.get(`/patient/${id}`)
//         setPatientById(response.data.data)
//     }
//     const addPatient = async (values: any) => {
//         if (id) {
//             try {
//                 const response = await BaseUrl.put(`/patient/${id}`, values)
//                 console.log(response.data.data)
//                 if (response.status == 200) {
//                     toast.success("Service Updated successfully")
//                     navigate("/patientlist")
//                 }
//             }
//             catch (err) {
//                 toast.error("Failed to add service " + err)
//             }
//         }

//         else {
//             try {
//                 const response = await BaseUrl.post("/patient", values)
//                 console.log(response.data.data)
//                 if (response.status == 200) {
//                     toast.success("Service added successfully")
//                     navigate("/patientlist")
//                 }
//             } catch (err) {
//                 toast.error("Failed to add service " + err)
//             }
//         }
//     }



//     return (
//         <>
//                   
//             <Formik
//                 initialValues={
//                     {
//                         name: patientById?.name ?? "",
//                         gender: patientById?.gender ?? "",
//                         dob: patientById?.dob ?? "",
//                         maritalStatus: patientById?.maritalStatus ?? "",
//                         mobileNo: patientById?.mobileNo ?? 0,
//                         emailId: patientById?.emailId ?? "",
//                         address1: patientById?.address1 ?? "",
//                         // address2:patientById?.address2?? "",
//                         city: patientById?.city ?? "",
//                         state: patientById?.state ?? ""
//                     }
//                 }
//                 onSubmit={(values) => {
//                     addPatient(values)
//                 }}
//             >


//                 {
//                     () => (

//                         <Form >
//                             <div className='grid grid-cols-1 md:grid-cols-2 overflow-auto'>

//                                 <div>
//                                     <span className='m-4 font-medium'>
//                                         First Name
//                                     </span>
//                                           
//                                     <Field
//                                         name='name'
//                                         type='text'
//                                         placeholder='Enter First Name'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4 '
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Mobile No.
//                                     </span>
//                                           
//                                     <Field
//                                         name='mobileNo'
//                                         type='number'
//                                         placeholder='Enter Mobile No.'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         DOB
//                                     </span>
//                                           
//                                     <Field
//                                         name='dob'
//                                         type='date'
//                                         placeholder='Enter DOB'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Email
//                                     </span>
//                                           
//                                     <Field
//                                         name='emailId'
//                                         type='text'
//                                         placeholder='Enter email'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>

//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Address
//                                     </span>
//                                           
//                                     <Field
//                                         name='address1'
//                                         type='text'
//                                         placeholder='Enter Address'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         City
//                                     </span>
//                                           
//                                     <Field
//                                         name='city'
//                                         type='text'
//                                         placeholder='Enter City'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <div className='flex items-center space-x-10 mt-10 font-medium'>
//                                         <Field type="radio" name="gender" value="Male" /> Male
//                                         <Field type="radio" name="gender" value="Female" /> Female
//                                         <Field type="radio" name="gender" value="Other" /> Other
//                                     </div>

//                                 </div>
//                                 <div className='md:pl-40 pl-5 mt-20 ml-80'>
//                                     <button className='bg-teal-500 w-40 h-10 rounded-lg' type='submit'>{id ? "Update" : "Submit"}</button>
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
// import { useCreatePatientMutation, useGetPatientByIdQuery, useUpdatePatientMutation } from '../../store/services/patient/petientQuery'
// import { toast } from 'react-toastify'
// import { useNavigate, useParams } from 'react-router-dom'
// import { useEffect, useState } from 'react'


// export default function AddPatient() {
//     const [Patient] = useCreatePatientMutation()
//     const [patientUpdate] = useUpdatePatientMutation()


//     const params = useParams();
//     const patientId = params.id;
//     const [id, setId] = useState<number>(0);
//     useEffect(() => {
//         setId(Number(patientId))
//     }, [])
//     const { data } = useGetPatientByIdQuery(id)
//     console.log(patientId)
//     const navigate = useNavigate()
//     const addPatient = async (values: any) => {
//         if (id) {
//             try {
//                 const response = await patientUpdate({id:id,values:values})
//                 if (response.data.code == 200) {
//                     toast.success("Patient Update Successfully")
//                     navigate("/patientlist")
//                 }
//             } catch (err) {
//                 toast.error("Failed to Update Patient")
//             }
//         }
//         else {
//             try {
//                 const response = await Patient(values)
//                 if (response.data.code == 200) {
//                     toast.success("Patient Added Successfully")
//                     navigate("/patientlist")
//                 }
//             } catch (err) {
//                 toast.error("Failed to Add Patient")
//             }
//         }


//     }


//     return (
//         <>
                  
//             <Formik
//                 enableReinitialize
//                 initialValues={
//                     {
//                         name: data?.data?.name ?? "",
//                         gender: data?.data?.gender ?? "",
//                         dob: data?.data?.dob ?? "",
//                         maritalStatus: data?.data?.maritalStatus ?? "",
//                         mobileNo: data?.data?.mobileNo ?? 0,
//                         emailId: data?.data?.emailId ?? "",
//                         address1: data?.data?.address1 ?? "",
//                         // address2:patientById?.address2?? "",
//                         city: data?.data?.city ?? "",
//                         state: data?.data?.state ?? ""
//                     }
//                 }
//                 onSubmit={(values) => {
//                     addPatient(values)
                
//                 }}
//             >


//                 {
//                     () => (

//                         <Form >
//                             <div className='grid grid-cols-1 md:grid-cols-2 overflow-auto'>

//                                 <div>
//                                     <span className='m-4 font-medium'>
//                                         First Name
//                                     </span>
                                          
//                                     <Field
//                                         name='name'
//                                         type='text'
//                                         placeholder='Enter First Name'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4 '
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Mobile No.
//                                     </span>
                                          
//                                     <Field
//                                         name='mobileNo'
//                                         type='number'
//                                         placeholder='Enter Mobile No.'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         DOB
//                                     </span>
                                          
//                                     <Field
//                                         name='dob'
//                                         type='date'
//                                         placeholder='Enter DOB'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Email
//                                     </span>
                                          
//                                     <Field
//                                         name='emailId'
//                                         type='text'
//                                         placeholder='Enter email'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>

//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         Address
//                                     </span>
                                          
//                                     <Field
//                                         name='address1'
//                                         type='text'
//                                         placeholder='Enter Address'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4 font-medium'>

//                                         City
//                                     </span>
                                          
//                                     <Field
//                                         name='city'
//                                         type='text'
//                                         placeholder='Enter City'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 <div>
//                                     <div className='flex items-center space-x-10 mt-10 font-medium'>
//                                         <Field type="radio" name="gender" value="Male" /> Male
//                                         <Field type="radio" name="gender" value="Female" /> Female
//                                         <Field type="radio" name="gender" value="Other" /> Other
//                                     </div>

//                                 </div>
//                                 <div className='md:pl-40 pl-5 mt-20 ml-80'>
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








import { Field, Formik, Form } from 'formik'
import { useCreatePatientMutation, useGetPatientByIdQuery, useUpdatePatientMutation } from '../../store/services/patient/petientQuery'
import { toast } from 'react-toastify'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function AddPatient() {
  const [Patient] = useCreatePatientMutation()
  const [patientUpdate] = useUpdatePatientMutation()
  const params = useParams()
  const patientId = params.id
  const [id, setId] = useState<number>(0)
  useEffect(() => {
    setId(Number(patientId))
  }, [])
  const { data } = useGetPatientByIdQuery(id)
  const navigate = useNavigate()

  const addPatient = async (values: any) => {
    if (id) {
      try {
        const response = await patientUpdate({ id: id, values: values })
        if (response.data.code == 200) {
          toast.success("Patient Update Successfully")
          navigate("/patientlist")
        }
      } catch (err) {
        toast.error("Failed to Update Patient")
      }
    } else {
      try {
        const response = await Patient(values)
        if (response.data.code == 200) {
          toast.success("Patient Added Successfully")
          navigate("/patientlist")
        }
      } catch (err) {
        toast.error("Failed to Add Patient")
      }
    }
  }

  return (
    <>
      <Formik
        enableReinitialize
        initialValues={{
          name: data?.data?.name ?? "",
          gender: data?.data?.gender ?? "",
          dob: data?.data?.dob ?? "",
          maritalStatus: data?.data?.maritalStatus ?? "",
          mobileNo: data?.data?.mobileNo ?? 0,
          emailId: data?.data?.emailId ?? "",
          address1: data?.data?.address1 ?? "",
          city: data?.data?.city ?? "",
          state: data?.data?.state ?? ""
        }}
        onSubmit={(values) => {
          addPatient(values)
        }}
      >
        {() => (
          <Form>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-auto p-4">

              <div className="flex flex-col">
                <label className="mb-2 font-medium">First Name</label>
                <Field name="name" type="text" placeholder="Enter First Name" className="border-2 rounded-lg p-3" />
              </div>

              <div className="flex flex-col">
                <label className="mb-2 font-medium">Mobile No.</label>
                <Field name="mobileNo" type="number" placeholder="Enter Mobile No." className="border-2 rounded-lg p-3" />
              </div>

              <div className="flex flex-col">
                <label className="mb-2 font-medium">DOB</label>
                <Field name="dob" type="date" className="border-2 rounded-lg p-3" />
              </div>

              <div className="flex flex-col">
                <label className="mb-2 font-medium">Email</label>
                <Field name="emailId" type="text" placeholder="Enter Email" className="border-2 rounded-lg p-3" />
              </div>

              <div className="flex flex-col">
                <label className="mb-2 font-medium">Address</label>
                <Field name="address1" type="text" placeholder="Enter Address" className="border-2 rounded-lg p-3" />
              </div>

              <div className="flex flex-col">
                <label className="mb-2 font-medium">City</label>
                <Field name="city" type="text" placeholder="Enter City" className="border-2 rounded-lg p-3" />
              </div>

              <div className="flex flex-col">
                <label className="mb-2 font-medium">Gender</label>
                <div className="flex items-center space-x-6">
                  <label className="flex items-center space-x-2">
                    <Field type="radio" name="gender" value="Male" /> <span>Male</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <Field type="radio" name="gender" value="Female" /> <span>Female</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <Field type="radio" name="gender" value="Other" /> <span>Other</span>
                  </label>
                </div>
              </div>

            </div>

            <div className="flex justify-center mt-10">
              <button className="bg-teal-500 w-40 h-10 rounded-lg text-white" type="submit">
                {id ? "Update" : "Submit"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  )
}
