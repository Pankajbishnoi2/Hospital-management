// import edit from '../Edit.png'
// import delet from '../Delete.png'
// import { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// interface EmployeeListProps {
//     firstName: string,
//     lastName: string,
//     emailId: string,
//     mobileNo: number,
//     id:number|undefined
// }
// export default function EmployeeList() {
//     const navigate=useNavigate();
//     const [employeeData, setemployeeData] = useState([]);
//     const employeelist = async () => {
//         const token = localStorage.getItem("token")
//         const response = await fetch("https://projects-api-prd-v1.codedonor.in/api/employee", {
//             headers: {
//                 "content-type": "application/json",
//                 "Authorization": `Bearer ${token}`
//             },
//         })
//         const data = await response.json();
//         setemployeeData(data.data);

//     }
//     useEffect(() => {
//         employeelist();
//     }, [])
//     const deleteEmployee = async (id: number | undefined) => {
//         const token = localStorage.getItem("token")
//         const response = await fetch(`https://projects-api-prd-v1.codedonor.in/api/employee/${id}`, {
//             method: "delete",
//             headers: {
//                 "content-type": "application/json",
//                 "Authorization": `Bearer ${token}`
//             }
//         })
//          if (response.ok) {
//            await employeelist();
//         }
//     }


//     return (

//         <>

//             <div className='text-nowrap overflow-auto'>
//                 <table className="w-full rounded-lg bg-white ">
//                     <thead className="bg-teal-500 text-white ">
//                         <tr >
//                             <th className="py-5 px-16 text-left">Sr No.</th>
//                             <th className="py-5 px-16 text-left">Name</th>
//                             <th className="py-5 px-16 text-left">Last Name</th>
//                             <th className="py-5 px-28 text-left">Email</th>
//                             <th className="py-5 px-20 text-left">Type</th>
//                             <th className="py-5 px-24 text-left">Mobile No</th>
//                             <th className="py-5 px-20 text-left">Action</th>
//                         </tr>
//                     </thead>


//                     <tbody>
//                         {employeeData.map((items: EmployeeListProps, index) => (
//                             <tr>
//                                 <td className="py-5 px-16 text-left">{index + 1}</td>
//                                 <td className="py-5 px-16 text-left">{items.firstName}</td>
//                                 <td className="py-5 px-20 text-left">{items.lastName}</td>
//                                 <td className="py-5 px-20 text-left">{items.emailId}</td>
//                                 <td className="py-5 px-20 text-left">Doctor</td>
//                                 <td className="py-5 px-24 text-left">{items.mobileNo}</td>
//                                 <td className='grid grid-cols-2 py-5 px-20 text-left'>
//                                     <img src={edit} onClick={()=>{navigate("/addemployee/"+items.id)}} alt="" />
//                                     <img src={delet} alt="" onClick={()=>{deleteEmployee(items.id)}}/>
//                                 </td>
//                             </tr>
//                         )
//                         )}
//                     </tbody>
//                 </table>
//             </div>
//         </>
//     )
// }















// import edit from '../Edit.png'
// import delet from '../Delete.png'
// import BaseUrl from '../../store/baseUrl/BaseUrl'
// import { toast } from 'react-toastify'
// import { useEffect, useState } from 'react'


// interface EmployeeListProps {
//     firstName: string,
//     lastName: string,
//     emailId: string,
//     mobileNo: number,
//     id: number | undefined
// }

// export default function EmployeeList() {
//     const [employeeData, setemployeeData] = useState([]);
//     const employeeList = async () => {
//         try {
//             const response = await BaseUrl.get("/employee")
//             console.log(response.data.data)
//             setemployeeData(response.data.data)
//         }
//         catch (err) {
//             toast.error("Failed to fetch employee list")
//         }
//     }
//     useEffect(() => {
//         employeeList()
//     }, [])

// const handleDelete = async(id:number|undefined)=>
// {
//     try{
//     const response = await BaseUrl.delete(`/employee/${id}`)
//     if (response) {
//                 await employeeList()
//             }
//     toast.success("Deleted Successfully")
//     }
//     catch(err)
//     {
//         toast.error("Failed to delete")
//     }
// }

//     return (

//         <>

//             <div className='text-nowrap overflow-auto'>
//                 <table className="w-full rounded-lg bg-white ">
//                     <thead className="bg-teal-500 text-white ">
//                         <tr >
//                             <th className="py-5 px-16 text-left">Sr No.</th>
//                             <th className="py-5 px-16 text-left">Name</th>
//                             <th className="py-5 px-16 text-left">Last Name</th>
//                             <th className="py-5 px-28 text-left">Email</th>
//                             <th className="py-5 px-20 text-left">Type</th>
//                             <th className="py-5 px-24 text-left">Mobile No</th>
//                             <th className="py-5 px-20 text-left">Action</th>
//                         </tr>
//                     </thead>


//                     <tbody>
//                         {employeeData.map((items: EmployeeListProps, index) => (
//                             <tr key={items.id}>
//                                 <td className="py-5 px-16 text-left">{index + 1}</td>
//                                 <td className="py-5 px-16 text-left">{items.firstName}</td>
//                                 <td className="py-5 px-20 text-left">{items.lastName}</td>
//                                 <td className="py-5 px-20 text-left">{items.emailId}</td>
//                                 <td className="py-5 px-20 text-left">Doctor</td>
//                                 <td className="py-5 px-24 text-left">{items.mobileNo}</td>
//                                 <td className='grid grid-cols-2 px-20 text-left'>
//                                     <img src={edit} alt="" />
//                                     <img src={delet} alt="" onClick={()=>{handleDelete(items.id)}} />
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </>
//     )
// }













import edit from '../Edit.png'
import delet from '../Delete.png'
import { useDeleteEmployeeMutation, useGetEmployeeQuery } from '../../store/services/employee/employeeQuery'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

interface EmployeeListProps {
    firstName: string
    lastName: string
    emailId: string
    mobileNo: number
    id: number | undefined
    employeeType: any
}

export default function EmployeeList() {
    const navigate = useNavigate()
    const { data, refetch } = useGetEmployeeQuery()
    const [remove] = useDeleteEmployeeMutation()
    const employeeData = data?.data
     console.log(data)

    const handleDelete = async (id: any) => {
        try {
            const response = await remove(id)
            if (response) {
                await refetch()
                toast.success("Employee Deleted Successfully")
            }
        } catch (err) {
            toast.error("Failed to Delete")
        }
    }

    useEffect(() => {
        refetch()
    }, [])

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg shadow-md">
                <thead className="bg-teal-500 text-white">
                    <tr>
                        <th className="py-4 px-6 text-left whitespace-nowrap">Sr No.</th>
                        <th className="py-4 px-6 text-left whitespace-nowrap">First Name</th>
                        <th className="py-4 px-6 text-left whitespace-nowrap">Last Name</th>
                        <th className="py-4 px-6 text-left whitespace-nowrap">Email</th>
                        <th className="py-4 px-6 text-left whitespace-nowrap">Type</th>
                        <th className="py-4 px-6 text-left whitespace-nowrap">Mobile No</th>
                        <th className="py-4 px-6 text-left whitespace-nowrap">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {employeeData?.map((items: EmployeeListProps, index: number) => (
                        <tr key={items.id} className="border-b hover:bg-gray-50">
                            <td className="py-4 px-6 whitespace-nowrap">{index + 1}</td>
                            <td className="py-4 px-6 whitespace-nowrap">{items.firstName}</td>
                            <td className="py-4 px-6 whitespace-nowrap">{items.lastName}</td>
                            <td className="py-4 px-6 whitespace-nowrap">{items.emailId}</td>
                            <td className="py-4 px-6 whitespace-nowrap">{items.employeeType?.name || 'N/A'}</td>
                            <td className="py-4 px-6 whitespace-nowrap">{items.mobileNo}</td>
                            <td className="py-4 px-6 whitespace-nowrap">
                                <div className="flex space-x-4">
                                    <img
                                        src={edit}
                                        alt="Edit"
                                        className="w-5 h-5 cursor-pointer"
                                        onClick={() => navigate(`/addemployee/${items.id}`)}
                                    />
                                    <img
                                        src={delet}
                                        alt="Delete"
                                        className="w-5 h-5 cursor-pointer"
                                        onClick={() => handleDelete(items.id)}
                                    />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
