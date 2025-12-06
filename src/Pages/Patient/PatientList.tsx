import { Field, Form, Formik } from 'formik'
import edit from '../Edit.png'
import delet from '../Delete.png'
import { useDeletePatientMutation, useGetPatientQuery } from '../../store/services/patient/petientQuery'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'


interface patient {
    name: string,
    gender: string,
    dob: string,
    maritalStatus: string,
    mobileNo: 0,
    emailId: string,
    address1: string,
    address: string,
    city: string,
    state: string,
    id: number | undefined
}
export default function PatientList() {
    const navigate = useNavigate();
    const { data, refetch } = useGetPatientQuery()
    console.log(data?.data)
    const patientData = data?.data;
    console.log(patientData)


    const [remove] = useDeletePatientMutation()
    const handleDelete = async (id: any) => {
        try {
            const response = await remove(id)
            if (response) {
                await refetch()
            }
        }
        catch (err) {
            toast.error("Failed to delete")
        }

    }
    useEffect(() => {
        refetch()
    }, [])

    return (
        <>
            <div className='text-nowrap overflow-auto'>
                <div>
                    <Formik
                        initialValues={{}}
                        onSubmit={() => { }}>

                        <Form>
                            <div className='flex gap-28 pl-20 pt-3'>
                                <div className=' border-2 mt-3 rounded-lg pt-2 w-'>Enter Name
                                    <Field
                                        name='username'
                                        type='text'

                                        className=' border-b-2  mb-2   '
                                    />
                                </div>
                                <div className=' border-2 mt-3 rounded-lg'>Enter  M.No.
                                    <Field
                                        name='username'
                                        type='number'

                                        className=' border-b-2  mb-2   '
                                    />
                                </div>
                                <div className=' border-2 mt-3 rounded-lg'>Date To
                                    <Field
                                        name='username'
                                        type='text'

                                        className=' border-b-2  mb-2   '
                                    />
                                </div>
                                <div className=' border-2 mt-3 rounded-lg'> Up To From
                                    <Field
                                        name='username'
                                        type='text'

                                        className=' border-b-2  mb-2   '
                                    />
                                </div>




                            </div>
                        </Form>
                    </Formik>
                       
                </div>
                <table className="w-full rounded-lg bg-white my-6">
                    <thead className="bg-teal-500 text-white ">
                        <tr >
                            <th className="py-5 px-16 text-left">Sr No.</th>
                            <th className="py-5 px-16 text-left">Name</th>
                            <th className="py-5 px-24 text-left">Mobile No.</th>
                            <th className="py-5 px-28 text-left">Email</th>
                            <th className="py-5 px-20 text-left">Address</th>
                            <th className="py-5 px-24 text-left">Date</th>
                            <th className="py-5 px-20 text-left">Total OPD</th>
                            <th className="py-5 px-20 text-left">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {patientData?.map((items: patient, index: number) => (
                            <tr key={items.id} >
                                <td className="py-5 px-16 text-left">{index + 1}</td>
                                <td className="py-5 px-16 text-left">{items.name}</td>
                                <td className="py-5 px-24 text-left">{items.mobileNo}</td>
                                <td className="py-5 px-20 text-left">{items.emailId}</td>
                                <td className="py-5 px-20 text-left">{items.address1}</td>
                                <td className="py-5 px-20 text-left">{items.dob}</td>
                                <td className='py-5 px-28 text-left"'>{items.id}</td>
                                <td className='grid grid-cols-2 py-5 px-20 text-left'>
                                    <img src={edit} alt="" onClick={() => { navigate("/addpatient/" + items.id) }} />
                                    <img src={delet} alt="" onClick={() => { handleDelete(items.id) }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
































// import { Field, Form, Formik } from 'formik'
// import edit from '../Edit.png'
// import delet from '../Delete.png'
// import BaseUrl from '../../store/baseUrl/BaseUrl'
// import { useEffect, useState } from 'react'
// import { toast } from 'react-toastify'
// import { useNavigate } from 'react-router-dom'

// interface patient
// {
//   name: string,
//   gender: string,
//   dob: string,
//   maritalStatus: string,
//   mobileNo: 0,
//   emailId: string,
//   address1: string,
//   address: string,
//   city: string,
//   state: string,
//   id:number|undefined
// }
// export default function PatientList() {
//     const navigate = useNavigate()
//     const [patientList, setPatientList] = useState([])
//    const patientData = async ()=>
//    {
//     const response =await BaseUrl.get("/patient")
//     console.log(response.data.data)
//     setPatientList(response.data.data)
//    }
//    useEffect(()=>{
//     patientData()
//    },[])

//    const deletePatient = async(id:number|undefined)=>
//    {
//     try{
//     const response = await BaseUrl.delete(`/patient/${id}`)
//     if(response)
//     {
//         await patientData()
//     }
//     toast.success("Deleted Successfully")
// }catch(err)
// {
//     toast.error("Unable to delete")
// }
//    }





//     return (
//         <>
//             <div className='text-nowrap overflow-auto'>
//                 <div>
//                     <Formik
//                         initialValues={{}}
//                         onSubmit={() => { }}>

//                         <Form>
//                             <div className='flex gap-28 pl-20 pt-3'>
//                                 <div className=' border-2 mt-3 rounded-lg pt-2 w-'>Enter Name
//                                     <Field
//                                         name='username'
//                                         type='text'

//                                         className=' border-b-2  mb-2   '
//                                     />
//                                 </div>
//                                 <div className=' border-2 mt-3 rounded-lg'>Enter  M.No.
//                                     <Field
//                                         name='username'
//                                         type='number'

//                                         className=' border-b-2  mb-2   '
//                                     />
//                                 </div>
//                                 <div className=' border-2 mt-3 rounded-lg'>Date To
//                                     <Field
//                                         name='username'
//                                         type='text'

//                                         className=' border-b-2  mb-2   '
//                                     />
//                                 </div>
//                                 <div className=' border-2 mt-3 rounded-lg'> Up To From
//                                     <Field
//                                         name='username'
//                                         type='text'

//                                         className=' border-b-2  mb-2   '
//                                     />
//                                 </div>




//                             </div>
//                         </Form>
//                     </Formik>
//                        
//                 </div>
//                 <table className="w-full rounded-lg bg-white">
//                     <thead className="bg-teal-500 text-white ">
//                         <tr >
//                             <th className="py-5 px-16 text-left">Sr No.</th>
//                             <th className="py-5 px-16 text-left">Name</th>
//                             <th className="py-5 px-24 text-left">Mobile No.</th>
//                             <th className="py-5 px-28 text-left">Email</th>
//                             <th className="py-5 px-20 text-left">Address</th>
//                             <th className="py-5 px-24 text-left">Date</th>
//                             <th className="py-5 px-20 text-left">Total OPD</th>
//                             <th className="py-5 px-20 text-left">Action</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {patientList.map((items:patient,index)=>(
//                             <tr key={items.id}>
// <td className="py-5 px-16 text-left">{index+1}</td>
// <td className="py-5 px-16 text-left">{items.name}</td>
// <td className="py-5 px-24 text-left">{items.mobileNo}</td>
// <td className="py-5 px-20 text-left">{items.emailId}</td>
// <td className="py-5 px-20 text-left">{items.address1}</td>
// <td className="py-5 px-20 text-left">{items.dob}</td>
// <td className='py-5 px-28 text-left"'>{items.id}</td>
//                                  <td className='grid grid-cols-2 py-5 px-20 text-left'>
//                                     <img src={edit}  alt="" onClick={()=>{navigate("/addpatient/"+items.id)}}/>
//                                     <img src={delet} alt="" onClick={()=>{deletePatient(items.id)}} />
//                                 </td>
//                             </tr>
//                        ))}
//                     </tbody>
//                 </table>
//             </div>
//         </>
//     )
// }






















// import { Field, Form, Formik } from 'formik'
// import { useEffect, useState } from 'react'
// import edit from '../Edit.png'
// import delet from '../Delete.png'
// import { useNavigate } from 'react-router-dom'
// // import { data } from 'react-router-dom'
// interface patientdata {
//     name: string,
//     address1: string,
//     emailId: string,
//     mobileNo: number,
//     dob: string,
//     id: number | undefined
// }
// export default function PatientList() {
//     const navigate = useNavigate()
//     const [patientdata, setpatientdata] = useState([])
//     const patientlist = async () => {
//         const token = localStorage.getItem("token")
//         const response = await fetch("https://projects-api-prd-v1.codedonor.in/api/patient", {
//             headers: {
//                 "content-type": "application/json",
//                 "Authorization": `Bearer ${token}`
//             }
//         })
//         const data = await response.json();
//         setpatientdata(data.data)
//     }
//     useEffect(() => {
//         patientlist()
//     }, [])
//     const deltepatient = async (id:number|undefined)=>{
//         const token = localStorage.getItem("token")
//         const response = await fetch(`https://projects-api-prd-v1.codedonor.in/api/patient/${id}`,{
//             method:"delete",
//             headers:{
//                 "content-type":"application/json",
//                 "Authorization":`Bearer ${token}`
//             }
//         })
//         if(response.ok)
//         {
//             await patientlist();
//         }
//     }
//     return (
//         <>
//             <div className='text-nowrap overflow-auto'>
//                 <div>
//                     <Formik
//                         initialValues={{}}
//                         onSubmit={() => { }}>

//                         <Form>
//                             <div className='flex gap-28 pl-20 pt-3'>
//                                 <div className=' border-2 mt-3 rounded-lg pt-2 w-'>Enter Name
//                                     <Field
//                                         name='username'
//                                         type='text'

//                                         className=' border-b-2  mb-2   '
//                                     />
//                                 </div>
//                                 <div className=' border-2 mt-3 rounded-lg'>Enter  M.No.
//                                     <Field
//                                         name='username'
//                                         type='number'

//                                         className=' border-b-2  mb-2   '
//                                     />
//                                 </div>
//                                 <div className=' border-2 mt-3 rounded-lg'>Date To
//                                     <Field
//                                         name='username'
//                                         type='text'

//                                         className=' border-b-2  mb-2   '
//                                     />
//                                 </div>
//                                 <div className=' border-2 mt-3 rounded-lg'> Up To From
//                                     <Field
//                                         name='username'
//                                         type='text'

//                                         className=' border-b-2  mb-2   '
//                                     />
//                                 </div>




//                             </div>
//                         </Form>
//                     </Formik>
//                        
//                 </div>
//                 <table className="w-full rounded-lg bg-white">
//                     <thead className="bg-teal-500 text-white ">
//                         <tr >
//                             <th className="py-5 px-16 text-left">Sr No.</th>
//                             <th className="py-5 px-16 text-left">Name</th>
//                             <th className="py-5 px-24 text-left">Mobile No.</th>
//                             <th className="py-5 px-28 text-left">Email</th>
//                             <th className="py-5 px-20 text-left">Address</th>
//                             <th className="py-5 px-24 text-left">Date</th>
//                             <th className="py-5 px-20 text-left">Total OPD</th>
//                             <th className="py-5 px-20 text-left">Action</th>
//                         </tr>
//                     </thead>

//                     <tbody>

//                         {patientdata.map((items:patientdata, index) => (
//                             <tr key={items.id}>
//                                 <td className="py-5 px-16 text-left">{index + 1}</td>
//                                 <td className="py-5 px-16 text-left">{items.name}</td>
//                                 <td className="py-5 px-24 text-left">{items.mobileNo}</td>
//                                 <td className="py-5 px-20 text-left">{items.emailId}</td>
//                                 <td className="py-5 px-20 text-left">{items.address1}</td>
//                                 <td className="py-5 px-20 text-left">{items.dob}</td>
//                                 <td className='py-5 px-28 text-left"'>{items.id}</td>
//                                  <td className='grid grid-cols-2 py-5 px-20 text-left'>
//                                     <img src={edit}  alt="" onClick={()=>{navigate("/addpatient/"+items.id)}} />
//                                     <img src={delet} alt="" onClick={()=>{deltepatient(items.id)}} />
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </>
//     )
// }

