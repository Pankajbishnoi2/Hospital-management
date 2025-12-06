import edit from '../Edit.png'
import delet from '../Delete.png'
import { useDeleteServiceMutation, useGetServiceQuery } from '../../store/services/service/serviceQuery'
import { useNavigate } from 'react-router-dom';

interface servicedata {
    name: string,
    id: number ,
    amount: number,
    validDay: string,
    discountable: boolean,
    serviceType:any,


}

export default function ServiceList() {
    const navigate = useNavigate();
   const {data, refetch} = useGetServiceQuery();
   console.log(data)
   const serviceData = data?.data
   

    const [remove] = useDeleteServiceMutation();
    const deleteList = async(id:any)=>{
        const response = await remove(id)
        if(response)
        {
            await refetch()
        }
    }


    return (
        <>
            <div className='text-nowrap overflow-auto'>
                <table className="w-full rounded-lg bg-white">
                    <thead className="bg-teal-500 text-white ">
                        <tr >
                            <th className="py-5 px-16 text-left">Sr No.</th>
                            <th className="py-5 px-16 text-left">Name</th>
                            <th className="py-5 px-16 text-left">Amount</th>
                            <th className="py-5 px-16 text-left">Service Type</th>
                            <th className="py-5 px-16 text-left">Valid Day</th>
                            <th className="py-5 px-16 text-left">Discountable</th>
                            <th className="py-5 px-16 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {serviceData&&serviceData.map((items: servicedata, index:number) => (
                            <tr key={items.id}>
                                <td className="py-5 px-16 text-left">{index + 1}</td>
                                <td className="py-5 px-16 text-left">{items.name}</td>
                                <td className="py-5 px-20 text-left">{items.amount}</td>
                                <td className="py-5 px-20 text-left">{items.serviceType.name}</td>
                                <td className="py-5 px-20 text-left">{items.validDay}</td>
                                <td className="py-5 px-24 text-left">{items.discountable == true ? "Yes" : "No"}</td>
                                <td className='grid grid-cols-2 px-10 text-left'>
                                    <img src={edit} alt="" onClick={() => { navigate("/addservice/" + items.id) }} />
                                    <img src={delet} alt="" onClick={() => { deleteList(items.id) }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </>
    )
}















// import edit from '../Edit.png'
// import delet from '../Delete.png'
// import BaseUrl from '../../store/baseUrl/BaseUrl'
// import { toast } from 'react-toastify'
// import { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// interface servicedata {
//     name: string,
//     id: number | undefined,
//     amount: number,
//     validDay: string,
//     discountable: boolean,
//     serviceType:any,


// }

// export default function ServiceList() {
//     const navigate = useNavigate();
//     const [serviceData, getServiceData] = useState([])
//     const serviceList = async () => {
//         try {
//             const response = await BaseUrl.get("/service")
//             getServiceData(response.data.data)
//             console.log(response.data.data)
//         }
//         catch (err) {
//             toast.error("Failed to Load Serive List")
//         }

//     }

//     useEffect(() => {
//         serviceList()
//     }, [])

//     const deleteList = async (id: number | undefined) => {
//         try {
//             const response = await BaseUrl.delete(`/service/${id}`,)
//             if (response) {
//                 await serviceList()
//             }
//         }
//         catch (err) {
//             toast.error("Failed to Delete")
//         }
//     }


//     return (
//         <>
//             <div className='text-nowrap overflow-auto'>
//                 <table className="w-full rounded-lg bg-white">
//                     <thead className="bg-teal-500 text-white ">
//                         <tr >
//                             <th className="py-5 px-16 text-left">Sr No.</th>
//                             <th className="py-5 px-16 text-left">Name</th>
//                             <th className="py-5 px-16 text-left">Amount</th>
//                             <th className="py-5 px-16 text-left">Service Type</th>
//                             <th className="py-5 px-16 text-left">Valid Day</th>
//                             <th className="py-5 px-16 text-left">Discountable</th>
//                             <th className="py-5 px-16 text-left">Action</th>
//                         </tr>
//                     </thead>
//                     <tbody>

//                         {serviceData.map((items: servicedata, index) => (
//                             <tr key={items.id}>
//                                 <td className="py-5 px-16 text-left">{index + 1}</td>
//                                 <td className="py-5 px-16 text-left">{items.name}</td>
//                                 <td className="py-5 px-20 text-left">{items.amount}</td>
//                                 <td className="py-5 px-20 text-left">{items.serviceType.name}</td>
//                                 <td className="py-5 px-20 text-left">{items.validDay}</td>
//                                 <td className="py-5 px-24 text-left">{items.discountable == true ? "Yes" : "No"}</td>
//                                 <td className='grid grid-cols-2 px-10 text-left'>
//                                     <img src={edit} alt="" onClick={() => { navigate("/addservice/" + items.id) }} />
//                                     <img src={delet} alt="" onClick={() => { deleteList(items.id) }} />
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>

//                 </table>
//             </div>
//         </>
//     )
// }
