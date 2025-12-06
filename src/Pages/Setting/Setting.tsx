import { useState } from "react";
import ServiceTypeDrawer from "./components/ServiceType";
import EmployeeTypeDrawer from "./components/EmployeeType";

export default function Setting() {
    const [openService, setOpenService] = useState(false);
    const [openEmployee, setOpenEmployee] = useState(false);

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8 place-items-center">
                <div className='border-2 rounded-lg w-60 h-72 flex flex-col shadow'>
                    <p className="text-lg font-semibold ml-4 mt-2">Admin</p>
                    <button onClick={() => setOpenService(true)} className='w-40 h-12 rounded-lg mt-6 mb-4 border-2 ml-9'>Service type</button>
                    <button onClick={() => setOpenEmployee(true)} className='w-40 h-12 rounded-lg mb-4 border-2 ml-9'>Employee type</button>
                    <button className='w-40 h-12 rounded-lg mb-4 border-2 ml-9'>OPD type</button>
                    <button className='w-40 h-12 rounded-lg mb-4 border-2 ml-9'>Patient type</button>
                </div>

                <div className='border-2 rounded-lg w-60 h-72 flex flex-col shadow'>
                    <p className="text-lg font-semibold ml-4 mt-2">User</p>
                    <button className='w-40 h-12 rounded-lg mt-24 border-2 ml-9'>No Data</button>
                </div>

                <div className='border-2 rounded-lg w-60 h-72 flex flex-col shadow'>
                    <p className="text-lg font-semibold ml-4 mt-2">Web</p>
                    <button className='w-40 h-12 rounded-lg mt-24 border-2 ml-9'>No Data</button>
                </div>
            </div>

            {openService && (
                <ServiceTypeDrawer open={openService} setOpen={setOpenService} />
            )}

            {openEmployee && (
                <EmployeeTypeDrawer open={openEmployee} setOpen={setOpenEmployee} />
            )}
        </>
    );
}
