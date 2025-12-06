import { useState } from 'react';
import profile from '../assets/profile.png';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
export default function Header() {
    const navigate = useNavigate();
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [showService, setShowService] = useState(false);
    const [showEmployee, setShowEmployee] = useState(false);
    const [showPatient, setShowPatient] = useState(false);
    const [showOpd, setShowOpd] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const handleLogOut = () => {
        localStorage.removeItem("token");
        navigate("/login")
        console.log("clicked")
        toast.success("Log Out Successfully")
    }

    return (
        <>


            <header className="bg-gradient-to-l from-green-600 to-teal-500 text-white shadow-lg px-6 py-4 mt-12 text-nowrap bg-gray-200">
                <div className='max-w-screen-xl mx-auto flex items-center justify-between'>
                    <div className="text-2xl font-bold">HP</div>
                    <div className="md:hidden">
                        <button onClick={() => setShowMobileMenu(!showMobileMenu)}>
                            {showMobileMenu ? <FaTimes size={24} /> : <FaBars size={24} />}
                        </button>
                    </div>
                    <nav className={`md:flex gap-8 text-lg items-start md:items-center absolute md:static top-20 left-0 w-full md:w-auto bg-white md:bg-transparent text-black md:text-white p-4 md:p-0 shadow-md md:shadow-none transition-all duration-300 ${showMobileMenu ? 'block' : 'hidden'}`}>
                        <div className="cursor-pointer font-semibold ">
                            <button
                                onClick={() => navigate('/dashboard')}
                            >
                                Dashboard
                            </button>
                        </div>
                        <div className="relative cursor-pointer font-semibold "
                            onClick={() => setShowService(!showService)}>
                            Service
                            {showService && (
                                <div className="absolute md:top-6 top-12 left-0 bg-white text-black shadow-lg rounded-md w-32 z-30 text-nowrap">
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'>
                                        <button
                                            onClick={() => navigate('/addservice')}
                                        >
                                            Add Service
                                        </button></div>
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'><button
                                        onClick={() => navigate('/servicelist')}
                                    >
                                        Service List
                                    </button></div>
                                </div>
                            )}
                        </div>
                        <div className="relative cursor-pointer font-semibold "
                            onClick={() => setShowEmployee(!showEmployee)}>
                            Employee
                            {showEmployee && (
                                <div className="absolute md:top-6 top-12 left-0 bg-white text-black shadow-lg rounded-md w-40 z-30 text-nowrap">
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'>
                                        <button
                                            onClick={() => navigate('/addemployee')}
                                        >
                                            Add Employee
                                        </button></div>
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'><button
                                        onClick={() => navigate('/employeelist')}
                                    >
                                        Employee List
                                    </button></div>
                                </div>
                            )}
                        </div>
                        <div className="relative cursor-pointer font-semibold "
                            onClick={() => setShowPatient(!showPatient)}>
                            Patient
                            {showPatient && (
                                <div className="absolute md:top-6 top-12 left-0 bg-white text-black shadow-lg rounded-md w-32 z-30 text-nowrap">
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'>
                                        <button
                                            onClick={() => navigate('/addpatient')}
                                        >
                                            Add Patient
                                        </button></div>
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'><button
                                        onClick={() => navigate('/patientlist')}
                                    >
                                        Patient List
                                    </button></div>
                                </div>
                            )}
                        </div>
                        <div className="relative cursor-pointer font-semibold "
                            onClick={() => setShowOpd(!showOpd)}>
                            OPD
                            {showOpd && (
                                <div className="absolute md:top-6 top-12 left-0 bg-white text-black shadow-lg rounded-md w-48 z-30 text-nowrap">
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'>
                                        <button
                                            onClick={() => navigate('/createopd')}
                                        >
                                            Add OPD
                                        </button></div>
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'>
                                        <button
                                            onClick={() => navigate('/opdlist')}
                                        >
                                            OPD List
                                        </button></div>
                                    
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'><button
                                        onClick={() => navigate('/opdreport')}
                                    >
                                        OPD Report
                                    </button></div>
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'><button
                                        onClick={() => navigate('/opdmonthlyreport')}
                                    >
                                        OPD Doctor Report
                                    </button></div>
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'><button
                                        onClick={() => navigate('/opdservicereport')}
                                    >
                                        OPD Service Report
                                    </button></div>
                                    <div className='px-4 py-2 hover:bg-teal-400 cursor-pointer'><button
                                        onClick={() => navigate('/hospitaldetails')}
                                    >
                                        Hospital Details
                                    </button></div>
                                </div>
                            )}
                        </div>
                        <div className="cursor-pointer font-semibold ">
                            <button
                                onClick={() => navigate("/setting")}>Setting</button>
                        </div>
                    </nav>
                    <div className="relative flex items-center gap-2 cursor-pointer"
                        onClick={() => setShowProfile(!showProfile)}>
                        {showProfile && (
                            <div className="absolute right-0 top-12 bg-white text-black shadow-lg rounded-md w-48 z-30">
                                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Pankaj</div>
                                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Profile</div>
                                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                    <button onClick={() => navigate("/changepassword")}>Change Password</button>
                                </div>
                                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={handleLogOut}>
                                    <button >Log Out</button>
                                </div>
                            </div>
                        )}
                        <span className="text-lg font-medium">Pankaj</span>
                        <img
                            src={profile}
                            alt="Profile"
                            className="w-10 h-10 rounded-full border-2 border-white"
                        />
                    </div>
                </div>
            </header>

        </>
    )
}
