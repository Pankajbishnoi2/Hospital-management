// import React from 'react'

export default function Dashboard() {
    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 p-8 place-items-center text-nowrap overflow-auto">
                    <div className='border-2 rounded-lg w-52 h-40 flex flex-col justify-center items-center shadow'>
                        <p className="text-lg font-semibold">Service</p>
                        <p className="text-2xl">5</p>
                    </div>
                    <div className='border-2 rounded-lg w-52 h-40 flex flex-col justify-center items-center shadow'>
                        <p className="text-lg font-semibold">Doctor</p>
                        <p className="text-2xl">7</p>
                    </div>
                
               
                    <div className='border-2 rounded-lg w-52 h-40 flex flex-col justify-center items-center shadow'>
                        <p className="text-lg font-semibold">Others</p>
                        <p className="text-2xl">15</p>
                    </div>
                    <div className='border-2 rounded-lg w-52 h-40 flex flex-col justify-center items-center shadow mt-16'>
                        <p className="text-lg font-semibold">Patient</p>
                        <p className="text-2xl">1500</p>
                    </div>
                
                

                    <div className='border-2 rounded-lg w-52 h-40 flex flex-col justify-center items-center shadow mt-16'>
                        <p className="text-lg font-semibold">Opd Today</p>
                        <p className="text-2xl">150</p>
                        <p className="text-2xl">3000</p>
                    </div>
                    <div className='border-2 rounded-lg w-52 h-40 flex flex-col justify-center items-center shadow mt-16'>
                        <p className="text-lg font-semibold">OPD Week</p>
                        <p className="text-2xl">2000</p>
                        <p className="text-2xl">100000</p>
                    </div>
                
            </div>
        </>
    )
}
