
import Header from './Header'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
    <Header/>
    <div className='bg-white w-[90%] mx-auto mt-14 p-6 rounded-lg shadow'>
        <Outlet />
    </div>

    </>
  )
}
