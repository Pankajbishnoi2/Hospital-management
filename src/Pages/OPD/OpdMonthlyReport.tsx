import { Field, Form, Formik } from 'formik'

export default function OpdMonthlyReport() {
    return (
        <>
            <div className='text-nowrap overflow-auto'>
                <div >
                    <Formik
                        initialValues={{}}
                        onSubmit={() => { }}
                    >

                        <Form>
                            <div className='flex gap-28 pl-60 pt-3 '>
                                <div className=' border-2 mt-3 rounded-lg w-11/12 md:w-3/12'>Date From
                                    <Field
                                        name='username'
                                        type='date'

                                        className='  mb-2  w-auto '
                                    />
                                </div>
                                <div className=' border-2 mt-3 rounded-lg w-11/12 md:w-3/12'> To
                                    <Field
                                        name='username'
                                        type='date'

                                        className='  mb-2   w-auto '
                                    />
                                </div>




                            </div>
                        </Form>
                    </Formik>
                         
                </div>
                <div className="mt-8 mx-8 bg-white shadow-md rounded-lg">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-teal-500 to-green-400 text-white">
                            <tr>
                                <th className="py-4 px-4 text-left">Sr. No.</th>
                                <th className="py-4 px-4 text-left">Date</th>
                                <th className="py-4 px-9 text-left">Doctor</th>
                                <th className="py-4 px-4 text-left">OPD</th>
                                <th className="py-4 px-4 text-left">Amount</th>
                                <th className="py-4 px-4 text-left">Discount</th>
                                <th className="py-4 px-4 text-left">Net Amount</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700 text-sm">
                            <tr className="bg-teal-50 text-left">
                                <td className="py-4 px-8">1</td>
                                <td className="py-4 px-2">01/03/2023</td>
                                <td className="py-4 px-8">Vikas Kumar</td>
                                <td className="py-4 px-8">15</td>
                                <td className="py-4 px-8">4500</td>
                                <td className="py-4 px-6">100</td>
                                <td className="py-4 px-8">4400</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="flex justify-end mt-8 px-8">
                    <div className="border-2 border-gray-300 rounded-md p-4 w-80 bg-white shadow">
                        <h2 className="font-semibold text-gray-800 mb-3">OPD Doctor Month Report</h2>
                        <div className="flex justify-between text-sm text-gray-700 border-b pt-2">
                            <span>Amount</span>
                            <span>135000</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-700 border-b pt-2">
                            <span>Discount</span>
                            <span>5000</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-700   pt-2">
                            <span>Net Amount</span>
                            <span>130000</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
