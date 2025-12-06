import { Field, Form, Formik } from 'formik'
import { Link } from 'react-router-dom'
import { useCreatePasswordMutation } from '../store/services/password/changePasswordQuery'
import { toast } from 'react-toastify';

export default function ChangePassword() {
    const [password] = useCreatePasswordMutation();

    const changePassword = async (values: any) => {
        try {
            const response = await password(values);
            if (response.data?.data) {
                toast.success("Password Updated Successfully");
            }
        } catch (err) {
            toast.error("Failed to change Password");
        }
    };

    return (
        <div className="p-8">
            <Formik
                initialValues={{
                    oldPassword: "",
                    newPassword: ""
                }}
                onSubmit={(values) => {
                    changePassword(values);
                }}
            >
                {() => (
                    <Form className="space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block mb-1 font-medium">Old Password</label>
                                <Field
                                    name="oldPassword"
                                    type="password"
                                    placeholder="Enter Old Password"
                                    className="w-1/2 border-2 rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block mb-1 font-medium">New Password</label>
                                <Field
                                    name="newPassword"
                                    type="password"
                                    placeholder="Enter New Password"
                                    className="w-1/2 border-2 rounded-lg p-3"
                                />
                            </div>

                            <div className="flex items-center space-x-2">
                                <Field
                                    type="checkbox"
                                    name="userName"
                                />
                                <span>Show</span>
                            </div>

                            <button
                                type="submit"
                                className="w-60 bg-teal-500 text-white rounded-lg p-3"
                            >
                                <Link to="/dashboard">Change Password</Link>
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
}
