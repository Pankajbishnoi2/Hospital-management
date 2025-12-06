
import { Field, Formik, Form } from 'formik'
import { useCreateHospitalMutation } from '../store/services/hospital/hospitalQuery'
import { Link, useNavigate } from 'react-router-dom';

interface hospitalData {
  FirstName: string,
  LastName: string,
  MobileNo: number,
  Gender: string,
  HospitalName: string,
  Logo: string,
  ResgisterNumber: number,
  ContactNumber: number,
  MailId: string,
  WebSite: string,
  Address1: string,
  Address2: string,
  City: string,
  State: string,
  Pincode: number,
  Logitude: string,
  Latitude: string,
  Password: string
}

export default function Signup() {
    const navigate = useNavigate();
  const [createHospital] = useCreateHospitalMutation();

  const addHospital = async (values: any) => {
    const response = await createHospital(values);
    console.log(response)
  }

  const handleSubmit = (values: hospitalData) => {
    const formData = new FormData()
    for (const key in values) {
      formData.append(key, values[key as keyof hospitalData]?.toString())
    }
    addHospital(formData)
  }

  return (
    <div className='p-6 md:p-10 bg-white shadow-lg rounded-lg max-w-6xl mx-auto'>
        <div className='ml-6'>
                        <button
                            type='submit'
                            className='w-36 bg-green-600 text-white rounded-lg p-3 mt-6'
                        >
                            <Link to="/auth">Back</Link>
                        </button>
                    </div>
      <h2 className="text-2xl font-bold mb-6 text-center">Hospital Details</h2>

      <Formik
        initialValues={{
          FirstName: "",
          
          LastName: "",
          MobileNo: 0,
          Gender: "",
          HospitalName: "",
          Logo: "",
          ResgisterNumber: 0,
          ContactNumber: 0,
          MailId: "",
          WebSite: "",
          Address1: "",
          Address2: "",
          City: "",
          State: "",
          Pincode: 0,
          Logitude: "",
          Latitude: "",
          Password: ""
        }}
        onSubmit={(values) => {
          console.log(values)
          handleSubmit(values)
            // navigate("/login")
            if(values.FirstName && values.LastName && values.MobileNo && values.HospitalName && values.MailId) {
              navigate("/login")
            }
        }}
      >
        {() => (
          <Form>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

             
              <div>
                <label className='block mb-2 font-medium'>First Name</label>
                <Field name='FirstName' type='text' placeholder='Enter First Name'
                  className='w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Last Name</label>
                <Field name='LastName' type='text' placeholder='Enter Last Name'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Mobile Number</label>
                <Field name='MobileNo' type='number' placeholder='Enter Mobile Number'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Gender</label>
                <div className='flex space-x-6'>
                  <label className='flex items-center space-x-2'>
                    <Field type="radio" name="Gender" value="Male" /> <span>Male</span>
                  </label>
                  <label className='flex items-center space-x-2'>
                    <Field type="radio" name="Gender" value="Female" /> <span>Female</span>
                  </label>
                  <label className='flex items-center space-x-2'>
                    <Field type="radio" name="Gender" value="Other" /> <span>Other</span>
                  </label>
                </div>
              </div>

              <div>
                <label className='block mb-2 font-medium'>Hospital Name</label>
                <Field name='HospitalName' type='text' placeholder='Enter Hospital Name'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Logo (URL)</label>
                <Field name='Logo' type='text' placeholder='Enter Logo URL'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Register Number</label>
                <Field name='ResgisterNumber' type='number' placeholder='Enter Register Number'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Contact Number</label>
                <Field name='ContactNumber' type='number' placeholder='Enter Contact Number'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Mail ID</label>
                <Field name='MailId' type='email' placeholder='Enter Email'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Website</label>
                <Field name='WebSite' type='text' placeholder='Enter Website'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Address 1</label>
                <Field name='Address1' type='text' placeholder='Enter Address 1'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Address 2</label>
                <Field name='Address2' type='text' placeholder='Enter Address 2'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>City</label>
                <Field name='City' type='text' placeholder='Enter City'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>State</label>
                <Field name='State' type='text' placeholder='Enter State'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Pincode</label>
                <Field name='Pincode' type='number' placeholder='Enter Pincode'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Longitude</label>
                <Field name='Logitude' type='text' placeholder='Enter Longitude'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Latitude</label>
                <Field name='Latitude' type='text' placeholder='Enter Latitude'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>

              <div>
                <label className='block mb-2 font-medium'>Password</label>
                <Field name='Password' type='password' placeholder='Enter Password'
                  className='w-full border border-gray-300 rounded-lg p-3' />
              </div>
            </div>

            <div className='flex justify-end mt-8'>
              <button type='submit' className='bg-teal-500 text-white px-6 py-3 rounded-lg hover:bg-teal-600 transition'  >
                Submit
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}
