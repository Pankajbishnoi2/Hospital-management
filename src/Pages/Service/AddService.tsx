import { Field, Formik, Form } from 'formik'
import { useCreateServiceMutation, useGetServiceByIdQuery, useUpdateServiceMutation } from '../../store/services/service/serviceQuery'
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useGetServiceTypeQuery } from '../../store/services/service/serviceTypeQuery';
import { useEffect, useState } from 'react';




export default function AddService() {
    const navigate = useNavigate()
    const { data } = useGetServiceTypeQuery();
    const [updateService] = useUpdateServiceMutation();
    const params = useParams();
    const serviceId = params.id;
    const [id, setId] = useState<number>(0);
    useEffect(() => {
        setId(Number(serviceId))
    }, [])
    const { data: serviceUpdate } = useGetServiceByIdQuery(id, {
        skip: !id,
    });

    const serviceType = data?.data
    const [createService] = useCreateServiceMutation();
    const addService = async (values: any) => {
        if (id) {
            const response = await updateService(values)
            console.log(response)
            if (response.data.code == 200) {
                toast.success("Service Updated Successfully")
                navigate("/servicelist")
            }
        }
        else {
            const response = await createService(values)
            console.log(response)
            if (response.data.code == 200) {
                toast.success("Service Added Successfully")
                navigate("/servicelist")
            }
        }
    }
    return (
        <>
               
            <Formik
                enableReinitialize
                initialValues={

                    {
                        name: serviceUpdate?.name ?? "",
                        amount: serviceUpdate?.amount ?? 0,
                        discountable: serviceUpdate?.discountable ?? false,
                        serviceTypeId: serviceUpdate?.serviceTypeId ?? 0,
                        validDay: serviceUpdate?.validDay ?? ""
                        // name: serviceById?.name ?? "",
                        // amount: serviceById?.amount ?? 0,
                        // discountable: serviceById?.discountable ?? false,
                        // // serviceTypeId:serviceById?.serviceTypeId?? 0,
                        // validDay: serviceById?.validDay ?? ""
                    }
                }
                onSubmit={(values) => {
                    addService(values)
                }}
            >

                {
                    () => (

                        <Form >
                            <div className='grid grid-cols-1 md:grid-cols-2 overflow-auto'>

                                <div>
                                    <span className='m-4'>
                                        Name
                                    </span>
                                       
                                    <Field
                                        name='name'
                                        type='text'
                                        placeholder='Enter Name'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4 '
                                    />
                                </div>
                                <div>
                                    <span className='m-4'>
                                        Amount
                                    </span>

                                       
                                    <Field
                                        name='amount'
                                        type='number'
                                        placeholder='Enter Amount'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    />
                                </div>
                                <div>
                                    <span className='m-4'>

                                        Service Type
                                    </span>
                                       
                                    <Field
                                        name='serviceTypeId'
                                        as="select"
                                        type='number'
                                        placeholder='Enter Service Type'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    >
                                        <option value="">Select Service Type</option>
                                        {serviceType?.map((items: any) => (
                                            <option value={items.id} key={items.id}>{items.name}</option>
                                        ))}
                                    </Field>
                                </div>
                                <div>
                                    <span className='m-4'>

                                        Valid Day
                                    </span>
                                       
                                    <Field
                                        name='validDay'
                                        type='text'
                                        placeholder='Enter Valid Day'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    />
                                </div>
                            </div>
                            <Field
                                type="checkbox"
                                name="discountable"

                            />
                            <span className='m-3'>
                                Discountable
                            </span>
                               
                               
                            <button type='submit'
                                className='w-40  bg-teal-500 text-white rounded-lg p-3 mb-4'>{id ? "Update" : "Submit"}</button>
                               
                               
                               
                               
                               

                        </Form>
                    )
                }
            </Formik>
        </>
    )
}






































// import { Field, Formik, Form } from 'formik'
// import BaseUrl from '../../store/baseUrl/BaseUrl'
// import { toast } from 'react-toastify'
// import { useNavigate, useParams } from 'react-router-dom'
// import { useEffect, useState } from 'react';

// interface serviceupdate {
//     name: string,
//     id: number | undefined,
//     amount: number,
//     validDay: string,
//     discountable: boolean

// }


// export default function AddService() {
//     const navigate = useNavigate();
//     const params = useParams();
//     const serviceId = params.id
//     console.log(serviceId)
//     const [id, setId] = useState<number>()
//     useEffect(() => {
//         if (params) {
//             setId(Number(params.id))
//             if (id) {
//                 getService(id)
//             }
//         }
//     }, [params])

//     const [serviceById, setServiceById] = useState<serviceupdate>();
//     const getService = async (id: number) => {
//         const response = await BaseUrl.get(`/service/${id}`)
//         setServiceById(response.data.data)
//     }



//     const addService = async (values: any) => {
//         if (id) {
//             try {
//                 const response = await BaseUrl.put(`/service/${id}`, values)
//                 if (response.status == 200) {
//                     toast.success("Service Updated Successfully")
//                     navigate("/servicelist")
//                 }
//             } catch (err) {
//                 alert(err)
//             }
//         }

//         else {

//             try {
//                 const response = await BaseUrl.post("/service", values)
//                 if (response.status == 200) {
//                     toast.success("Service Added Successfully")
//                     navigate("/servicelist")
//                 }
//             } catch (err) {
//                 alert(err)
//             }


//         }
//     }
//     return (
//         <>
//                
//             <Formik
//                 initialValues={
//                     {
//                         name: serviceById?.name ?? "",
//                         amount: serviceById?.amount ?? 0,
//                         discountable: serviceById?.discountable ?? false,
//                         // serviceTypeId:serviceById?.serviceTypeId?? 0,
//                         validDay: serviceById?.validDay ?? ""
//                     }
//                 }
//                 onSubmit={(values) => {
//                     addService(values)
//                 }}
//             >

//                 {
//                     () => (

//                         <Form >
//                             <div className='grid grid-cols-1 md:grid-cols-2 overflow-auto'>

//                                 <div>
//                                     <span className='m-4'>
//                                         Name
//                                     </span>
//                                        
//                                     <Field
//                                         name='name'
//                                         type='text'
//                                         placeholder='Enter Name'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4 '
//                                     />
//                                 </div>
//                                 <div>
//                                     <span className='m-4'>
//                                         Amount
//                                     </span>

//                                        
//                                     <Field
//                                         name='amount'
//                                         type='number'
//                                         placeholder='Enter Amount'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                                 {/* <div>
//                                     <span className='m-4'>

//                                         Service Type
//                                     </span>
//                                        
//                                     <Field
//                                         name='serviceTypeId'
//                                         type='number'
//                                         placeholder='Enter Service Type'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div> */}
//                                 <div>
//                                     <span className='m-4'>

//                                         Valid Day
//                                     </span>
//                                        
//                                     <Field
//                                         name='validDay'
//                                         type='text'
//                                         placeholder='Enter Valid Day'
//                                         className='w-11/12 border-2 rounded-lg p-3 mb-4'
//                                     />
//                                 </div>
//                             </div>
//                             <Field
//                                 type="checkbox"
//                                 name="discountable"

//                             />
//                             <span className='m-3'>
//                                 Discountable
//                             </span>
//                                
//                                
//                             <button type='submit'
//                                 className='w-40  bg-teal-500 text-white rounded-lg p-3 mb-4'>{id?"Update":"Submit"}</button>
//                                
//                                
//                                
//                                
//                                

//                         </Form>
//                     )
//                 }
//             </Formik>
//         </>
//     )
// }









