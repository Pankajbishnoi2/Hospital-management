import { Field, Formik, Form } from 'formik'
import {useGetServiceQuery } from '../../store/services/service/serviceQuery'
import { useGetPatientQuery } from '../../store/services/patient/petientQuery';
import { useGetEmployeeQuery } from '../../store/services/employee/employeeQuery';
import { useCreateOpdMutation } from '../../store/services/opd/opdQuery';
import { toast } from 'react-toastify';

export default function CreateOpd() {
    const {data: serviceId}=useGetServiceQuery()
    const {data: patientId} = useGetPatientQuery()
    const {data: doctorId} = useGetEmployeeQuery()
    const [addopd] = useCreateOpdMutation()
    console.log(serviceId?.data);
    console.log(patientId?.data);
    console.log(doctorId?.data);
    const serviceData = serviceId?.data;
    const patientData = patientId?.data;
    const doctorData = doctorId?.data;
    const handleSubmit = async (values: any) => {
        try {
            const response = await addopd(values);
            if (response?.data?.code === 200) {
                toast.success(response.data.messages[0] || 'OPD Created Successfully');
            }
        } catch (err) {
            toast.error("Operation Failed");
        }
    }

    return (
        <>

            <Formik
                enableReinitialize
                initialValues={

                    {

                        patientId: "",
                        doctorId: 0,
                        amount: 0,
                        weight: "",
                        serviceTypeId: 0,
                        description: "",
                        validDay: "",
                        discountable: false,
                        invoiceNumber:0,
                        temp: "",
                        bp: "",
                    }
                }
                onSubmit={(values) => {
                    handleSubmit(values)

                }}
            >

                {
                    () => (

                        <Form >
                            <div className='grid grid-cols-1 md:grid-cols-2 overflow-auto'>

                                <div>
                                    <span className='m-4'>
                                        Patient Id
                                    </span>

                                    <Field
                                        name='patientId'
                                        as="select"
                                        type='text'
                                        placeholder='Enter Name'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4 '
                                    >
                                         <option value="">Select Patient Id</option>
                                        {patientData && patientData.map((item: any) => (
                                            <option key={item.id} value={item.id}>
                                                {item.id}
                                            </option>
                                        ))}
                                        </Field>
                                </div>
                                <div>
                                    <span className='m-4'>
                                        Employee Id
                                    </span>


                                    <Field
                                        name='doctorId'
                                        as="select"
                                        type='number'
                                        placeholder='Enter Amount'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    >
                                         <option value="">Select Service Id</option>
                                        {doctorData && doctorData.map((item: any) => (
                                            <option key={item.id} value={item.id}>
                                                {item.id}
                                            </option>
                                        ))}
                                            </Field>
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
                                        weight
                                    </span>


                                    <Field
                                        name='weight'
                                        type='text'
                                        placeholder='Enter Amount'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    />
                                </div>
                                <div>
                                    <span className='m-4'>
                                        Description
                                    </span>


                                    <Field
                                        name='description'
                                        type='text'
                                        placeholder='Enter Amount'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    />
                                </div>
                                <div>
                                    <span className='m-4'>

                                        Service Id
                                    </span>

                                    <Field
                                        name='serviceTypeId'
                                        as="select"
                                        type='number'
                                        placeholder='Enter Service Type'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    >
                                        <option value="">Select Service Id</option>
                                        {serviceData && serviceData.map((item: any) => (
                                            <option key={item.id} value={item.id}>
                                                {item.id}
                                            </option>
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
                                <div>
                                    <span className='m-4'>

                                        Temperature
                                    </span>

                                    <Field
                                        name='temp'
                                        type='text'
                                        placeholder='Enter Valid Day'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    />
                                </div>
                                <div>
                                    <span className='m-4'>

                                        BP
                                    </span>

                                    <Field
                                        name='bp'
                                        type='text'
                                        placeholder='Enter BP'
                                        className='w-11/12 border-2 rounded-lg p-3 mb-4'
                                    />  
                                </div>
                                <div>
                                    <span className='m-4'>

                                        Invoice Number
                                    </span>

                                    <Field
                                        name='invoiceNumber'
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
                                className='w-40  bg-teal-500 text-white rounded-lg p-3 mb-4'>Submit</button>






                        </Form>
                    )
                }
            </Formik>
        </>
    )
}





