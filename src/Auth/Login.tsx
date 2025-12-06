import { Field, Formik, Form } from 'formik'
import { FaFacebook, FaGooglePlus, FaLinkedinIn } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { useLoginUserMutation } from '../store/services/login/loginQuery'
import { toast } from 'react-toastify'

export default function Login() {
    const navigate = useNavigate()
    const [login] = useLoginUserMutation()

    const handleLogin = async (values: any) => {
        try {
            const response = await login(values)
            if (response.data.code === 200) {
                localStorage.setItem("token", response.data.token)
                toast.success("Login successfully")
                navigate("/dashboard")
            }
        } catch (err) {
            console.log(err)
        }
    }

    return (


        <div className="flex h-screen flex-col md:flex-row">
            <div className='ml-6'>
                <button
                    type='submit'
                    className='w-36 bg-green-600 text-white rounded-lg p-3 mt-6'
                >
                    <Link to="/auth">Back</Link>
                </button>
            </div>
            <div className='w-full md:w-[60%] flex items-center justify-center px-6 min-h-screen'>
                <div className="w-full max-w-sm text-center space-y-4">
                    <h1 className='text-3xl font-bold'>Login to Your Account</h1>
                    <p className='font-light'>Login using social networks</p>

                    <div className="flex justify-center gap-4">
                        <FaFacebook className="text-gray-600 text-2xl cursor-pointer" />
                        <FaGooglePlus className="text-red-600 text-2xl cursor-pointer" />
                        <FaLinkedinIn className="text-gray-600 text-2xl cursor-pointer" />
                    </div>

                    <Formik
                        initialValues={{ userName: "", password: "" }}
                        onSubmit={(values) => handleLogin(values)}
                    >
                        {() => (
                            <Form className="w-full space-y-4">
                                <Field
                                    name='userName'
                                    type='text'
                                    placeholder='Email'
                                    className='w-full border bg-gray-200 rounded-lg p-3'
                                />
                                <Field
                                    name='password'
                                    type='password'
                                    placeholder='Password'
                                    className='w-full border bg-gray-200 rounded-lg p-3'
                                />
                                <button
                                    type='submit'
                                    className='w-full bg-green-600 text-white rounded-lg p-3'
                                >
                                    Login
                                </button>
                                <div className='flex justify-center'>
                                    <Link to="/forgot" className='text-red-500'>Forgot Password?</Link>
                                </div>
                                <div>
                                    <button
                                        type='submit'
                                        className='w-full bg-green-600 text-white rounded-lg p-3'
                                    >
                                        <Link to="/signup">Sign Up</Link>
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>

            <div className="hidden md:block relative w-[40%] bg-gradient-to-b from-green-600 to-teal-600">
                <div className="absolute top-10 h-16 w-16 bg-white left-20 rotate-45 opacity-20"></div>

                <div className="absolute bottom-32 h-32 w-32 bg-white right-32 opacity-20 rounded-full"></div>
            </div>
        </div>
    )
}

// import { Field, Formik, Form } from 'formik'
// import { FaFacebook, FaGooglePlus, FaLinkedinIn, FaEye, FaEyeSlash } from 'react-icons/fa'
// import { Link, useNavigate } from 'react-router-dom'
// import { useLoginUserMutation } from '../store/services/login/loginQuery'
// import { toast } from 'react-toastify'
// import { useState } from 'react'

// export default function Login() {
//   const navigate = useNavigate()
//   const [login] = useLoginUserMutation()
//   const [showPassword, setShowPassword] = useState(false)

//   const handleLogin = async (values: any) => {
//     try {
//       const response = await login(values)
//       if (response.data.code == 200) {
//         localStorage.setItem("token", response.data.token)
//         toast.success("Login successfully")
//         navigate("/dashboard")
//       }
//     } catch (err) {
//       console.log(err)
//     }
//   }

//   return (
//     <div className="flex h-screen flex-col md:flex-row">
//       <div className='ml-6'>
//         <button type='submit' className='w-36 bg-green-600 text-white rounded-lg p-3 mt-6'>
//           <Link to="/auth">Back</Link>
//         </button>
//       </div>

//       <div className='w-full md:w-[60%] flex items-center justify-center px-6 min-h-screen'>
//         <div className="w-full max-w-sm text-center space-y-4">
//           <h1 className='text-3xl font-bold'>Login to Your Account</h1>
//           <p className='font-light'>Login using social networks</p>

//           <div className="flex justify-center gap-4">
//             <FaFacebook className="text-gray-600 text-2xl cursor-pointer" />
//             <FaGooglePlus className="text-red-600 text-2xl cursor-pointer" />
//             <FaLinkedinIn className="text-gray-600 text-2xl cursor-pointer" />
//           </div>

//           <Formik
//             initialValues={{ userName: "", password: "" }}
//             onSubmit={(values) => handleLogin(values)}
//           >
//             {() => (
//               <Form className="w-full space-y-4">
//                 <Field
//                   name='userName'
//                   type='text'
//                   placeholder='Email'
//                   className='w-full border bg-gray-200 rounded-lg p-3'
//                 />

//                 <div className="relative">
//                   <Field
//                     name='password'
//                     type={showPassword ? 'text' : 'password'}
//                     placeholder='Password'
//                     className='w-full border bg-gray-200 rounded-lg p-3 pr-12'
//                   />
//                   <div
//                     className="absolute right-4 top-3.5 cursor-pointer text-xl text-gray-600"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? <FaEyeSlash /> : <FaEye />}
//                   </div>
//                 </div>

//                 <button type='submit' className='w-full bg-green-600 text-white rounded-lg p-3'>
//                   Login
//                 </button>

//                 <div className='flex justify-center'>
//                   <Link to="/forgot" className='text-red-500'>Forgot Password?</Link>
//                 </div>

//                 <div>
//                   <button type='button' className='w-full bg-green-600 text-white rounded-lg p-3'>
//                     <Link to="/signup">Sign Up</Link>
//                   </button>
//                 </div>
//               </Form>
//             )}
//           </Formik>
//         </div>
//       </div>

//       <div className="hidden md:block relative w-[40%] bg-gradient-to-b from-green-600 to-teal-600">
//         <div className="absolute top-10 h-16 w-16 bg-white left-20 rotate-45 opacity-20"></div>
//         <div className="absolute bottom-32 h-32 w-32 bg-white right-32 opacity-20 rounded-full"></div>
//       </div>
//     </div>
//   )
// }



// import { Field, Formik, Form } from 'formik'
// import { FaFacebook, FaGooglePlus, FaLinkedinIn } from 'react-icons/fa'
// import { Link, useNavigate } from 'react-router-dom'
// import { useLoginUserMutation } from '../store/services/login/loginQuery'
// import { toast } from 'react-toastify'

// export default function Login() {
//     const navigate = useNavigate()
//     const [login] = useLoginUserMutation()

//     const handleLogin = async (values: any) => {
//         try {
//             const response = await login(values)
//             if (response.data.code === 200) {
//                 localStorage.setItem("token", response.data.token)
//                 toast.success("Login successfully")
//                 navigate("/dashboard")
//             }
//         } catch (err) {
//             console.log(err)
//         }
//     }

//     return (


//         <div className="flex h-screen flex-col md:flex-row">
//             <div className='ml-6'>
//                 <button
//                     type='submit'
//                     className='w-36 bg-green-600 text-white rounded-lg p-3 mt-6'
//                 >
//                     <Link to="/auth">Back</Link>
//                 </button>
//             </div>
//             <div className='w-full md:w-[60%] flex items-center justify-center px-6 min-h-screen'>
//                 <div className="w-full max-w-sm text-center space-y-4">
//                     <h1 className='text-3xl font-bold'>Login to Your Account</h1>
//                     <p className='font-light'>Login using social networks</p>

//                     <div className="flex justify-center gap-4">
//                         <FaFacebook className="text-gray-600 text-2xl cursor-pointer" />
//                         <FaGooglePlus className="text-red-600 text-2xl cursor-pointer" />
//                         <FaLinkedinIn className="text-gray-600 text-2xl cursor-pointer" />
//                     </div>

//                     <Formik
//                         initialValues={{ userName: "", password: "" }}
//                         onSubmit={(values) => handleLogin(values)}
//                     >
//                         {() => (
//                             <Form className="w-full space-y-4">
//                                 <Field
//                                     name='userName'
//                                     type='text'
//                                     placeholder='Email'
//                                     className='w-full border bg-gray-200 rounded-lg p-3'
//                                 />
//                                 <Field
//                                     name='password'
//                                     type='password'
//                                     placeholder='Password'
//                                     className='w-full border bg-gray-200 rounded-lg p-3'
//                                 />
//                                 <button
//                                     type='submit'
//                                     className='w-full bg-green-600 text-white rounded-lg p-3'
//                                 >
//                                     Login
//                                 </button>
//                                 <div className='flex justify-center'>
//                                     <Link to="/forgot" className='text-red-500'>Forgot Password?</Link>
//                                 </div>
//                                 <div>
//                                     <button
//                                         type='submit'
//                                         className='w-full bg-green-600 text-white rounded-lg p-3'
//                                     >
//                                         <Link to="/signup">Sign Up</Link>
//                                     </button>
//                                 </div>
//                             </Form>
//                         )}
//                     </Formik>
//                 </div>
//             </div>

//             <div className="hidden md:block relative w-[40%] bg-gradient-to-b from-green-600 to-teal-600">
//                 <div className="absolute top-10 h-16 w-16 bg-white left-20 rotate-45 opacity-20"></div>

//                 <div className="absolute bottom-32 h-32 w-32 bg-white right-32 opacity-20 rounded-full"></div>
//             </div>
//         </div>
//     )
// }
