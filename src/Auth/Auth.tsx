import { useNavigate } from "react-router-dom";

export default function Auth() {
    const navigate = useNavigate();


    return (
        <div className="flex h-screen flex-col md:flex-row">
            <div className='w-full md:w-[60%] flex items-center justify-center px-6 min-h-screen'>
                <div className="w-full max-w-sm text-center space-y-4">
                    <div className='flex flex-col items-center space-y-4 '>
                    <button className="bg-gradient-to-t from-green-500 to-teal-500 p-6 rounded-lg shadow-lg w-11/12" onClick={() => navigate('/login')}>
                        Login
                    </button>
                    <h1>OR</h1>
                    <button className="bg-gradient-to-t from-green-500 to-teal-500 p-6 rounded-lg shadow-lg w-11/12" onClick={() => navigate('/signup')}>
                    Sign Up
                    </button>
                    </div>
                </div>
            </div>

            <div className="hidden md:block relative w-[40%] bg-gradient-to-b from-green-600 to-teal-600">
                <div className="absolute top-10 h-16 w-16 bg-white left-20 rotate-45 opacity-20"></div>

                <div className="absolute bottom-32 h-32 w-32 bg-white right-32 opacity-20 rounded-full"></div>
            </div>
        </div>
    )
}
