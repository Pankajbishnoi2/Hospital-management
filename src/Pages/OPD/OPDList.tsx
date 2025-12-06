import { Field, Form, Formik } from 'formik'
import { useGetOpdQuery } from '../../store/services/opd/opdQuery'
import { useGetEmployeeQuery } from '../../store/services/employee/employeeQuery';

export default function OPDList() {
    const {data} = useGetOpdQuery();
    const {data: doctorId} = useGetEmployeeQuery();
    console.log(data?.data)
    console.log(doctorId?.data)
    const getOpd = data?.data
    return (
        <>
            <div className='text-nowrap overflow-auto'>
                <div>
                    <Formik
                        initialValues={{}}
                        onSubmit={() => { }}>

                        <Form>
                            <div className='flex gap-28 pl-60 pt-3'>
                                <div className=' border-2 mt-3 rounded-lg'>From
                                    <Field
                                        name='username'
                                        type='text'

                                        className=' border-b-2  mb-2   '
                                    />
                                </div>
                                <div className=' border-2 mt-3 rounded-lg'> To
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
                <table className="table-auto rounded-lg bg-white mt-6">
                    <thead className="bg-teal-500 text-white ">
                        <tr >
                            <th className="py-5 px-4 text-left text-nowrap">Sr No.</th>
                            <th className="py-5 px-5 text-left text-nowrap">Patient</th>
                            <th className="py-5 px-11 text-left text-nowrap">OPD No.</th>
                            <th className="py-5 px-8 text-left text-nowrap">Dob.</th>
                            <th className="py-5 px-11 text-left text-nowrap">Invoice No.</th>
                            <th className="py-5 px-11 text-left text-nowrap">Doctor</th>
                            <th className="py-5 px-11 text-left text-nowrap">Service</th>
                            <th className="py-5 px-11 text-left text-nowrap">Amount </th>
                            <th className="py-5 px-11 text-left text-nowrap">BP</th>
                            <th className="py-5 px-11 text-left text-nowrap">Weight</th>
                            <th className="py-5 px-11 text-left text-nowrap">Temp.</th>
                            <th className="py-5 px-11 text-left text-nowrap">Date</th>
                            <th className="py-5 px-11 text-left text-nowrap">Day</th>
                        </tr>
                    </thead>
                    
                    <tbody>
                        {getOpd&&getOpd.map((items:any,index:number)=>(
                        <tr key={items.id}>
                            <td className="py-5 px-4  text-left">{index+1}</td>
                            <td className="py-5 px-5  text-left">{items.patient.name}</td>
                            <td className="py-5 px-11 text-left">--</td>
                            <td className="py-5 px-2  text-left">{items.patient.dob}</td>
                            <td className="py-5 px-16 text-left">{items.invoiceNumber}</td>
                            <td className="py-5 px-11 text-left">Vikas</td>
                            <td className='py-5 px-11 text-left'>OPD</td>
                            <td className='py-5 px-14 text-left'>100</td>
                            <td className='py-5 px-8  text-left flex'>{items.bp}</td>
                            <td className='py-5 px-11 text-left"'>{items.weight}</td>
                            <td className='py-5 px-11 text-left"'>{items.temp}</td>
                            <td className='py-5 px-4 text-left"'>{items.createdDate}</td>
                            <td className='py-5 px-14 text-left"'>5</td>
                        </tr>
                       ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
