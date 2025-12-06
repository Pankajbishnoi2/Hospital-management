import password from '../assets/password.png'
import { Field, Form, Formik } from 'formik'
import { Link } from 'react-router-dom'

export default function Forgot() {
    return (
        <div className='flex h-screen'>
            <div className='hidden lg:block w-full md:w-1/2'>
                <img src={password} alt="" className='h-full w-full object-cover' />
            </div>
            <div className='flex flex-col w-full md:w-1/3 justify-center m-auto px-6 space-y-6'>
                <div>
                    <h1 className='font-semibold text-4xl'>Forgot</h1>
                    <h1 className='font-semibold text-4xl whitespace-nowrap'>Your Password?</h1>
                </div>

                <Formik
                    initialValues={{}}
                    onSubmit={() => {}}
                >
                    {() => (
                        <Form className='space-y-6'>
                            <Field
                                name='email'
                                type='email'
                                placeholder='Email Address'
                                className='w-80 p-3 border-b-4 border-teal-400 focus:outline-none'
                            />

                            <button
                                type='submit'
                                className='w-80 bg-teal-500 text-white rounded-lg p-3'
                            >
                                <Link to="/login">Reset Password</Link>
                            </button>

                            <div className='flex justify-center'>
                                <Link to="/login" className='text-gray-500'>Back to Login</Link>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    )
}
