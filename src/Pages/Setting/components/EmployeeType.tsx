// import { IconButton } from '@mui/material'
// import AddIcon from '@mui/icons-material/Add';
// import Drawer from '@mui/material/Drawer';
// import { Formik, Form, Field } from 'formik';
// import { useGetEmployeeTypeQuery } from '../../../store/services/employee/employeeTypeQuery';

// export default function EmployeeTypeDrawer({
//     open,
//     setOpen,

// }: {
//     open: boolean;
//     setOpen: (i: boolean) => void;
// }) {
    // const {data } = useGetEmployeeTypeQuery();
    // console.log(data?.data)
    // const employeeType = data?.data;
//     return (
//         <Drawer
//             anchor="right"
//             open={open}
//             onClose={() => setOpen(false)}
//             PaperProps={{ sx: { width: 800 } }}
//         >
//             <div className="p-6 bg-white h-full">
//                 <div className="bg-gradient-to-l from-green-600 to-teal-500 h-16 rounded-lg">
//                     <h2 className="text-xl font-semibold text-white ml-10 pt-4">
//                         Employee Type
//                     </h2>
//                 </div>

//                 <Formik
//                     enableReinitialize
//                     initialValues={{ name: '' }}
//                     onSubmit={(values) => console.log(values)}
//                 >
//                     {() => (
//                         <Form>
//                             <div className="flex items-center gap-4 mb-6 mt-4 ml-10">
//                                 <Field
//                                     name="name"
//                                     placeholder="Name"
//                                     className="border rounded-md px-4 py-2 w-full max-w-xs outline-none focus:ring-2 focus:ring-green-400"
//                                 />
//                             <IconButton type="submit" color="primary">
//                                 <AddIcon />
//                             </IconButton>
//                             </div>
//                         </Form>
//                     )}
//                 </Formik>

//                 <table className="w-full border-collapse">
//                     <thead>
//                         {employeeType&&employeeType.map((items:any)=>(
//                         <tr className="bg-gray-100 text-left" key={items.id} >
//                             <th className="py-3 px-4">{items.name}</th>
//                         </tr>
//                         ))}
//                     </thead>
//                     <tbody>
//                         <tr className="bg-green-50">
//                             <td className="py-3 px-4"></td>
//                         </tr>
//                     </tbody>
//                 </table>
//             </div>
//         </Drawer>
//     );
// }





import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import Switch from '@mui/material/Switch';
import { Formik, Form, Field } from 'formik';
import { useGetEmployeeTypeQuery } from '../../../store/services/employee/employeeTypeQuery';


export default function EmployeeTypeDrawer({
  open,
  setOpen,
  
}: {
  open: boolean;
  setOpen: (i: boolean) => void;
  
}) {

    const {data } = useGetEmployeeTypeQuery();
    console.log(data?.data)
    const employeeType = data?.data;
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={() => {
        setOpen(false);
        
      }}
       PaperProps={{
    sx: {
      width: {
        xs: '100%', 
        sm: 600,    
        md: 800     
      }
    }
  }}
    >
      <div className="p-6 bg-white h-full">
        <div className="bg-gradient-to-l from-green-600 to-teal-500 h-16 rounded-lg">
          <h2 className="text-xl font-semibold text-white ml-10 pt-4">
           Employee Type
          </h2>
        </div>

        <Formik
          enableReinitialize
          initialValues={{
            name:'',
            
          }}
           onSubmit={(values) => console.log(values)}
        >
          {() => (
            <Form>
              <div className="flex items-center gap-4 mb-6 mt-4 ml-10">
                <Field
                  name="name"
                  placeholder="Name"
                  className="border rounded-md px-4 py-2 w-full max-w-xs outline-none focus:ring-2 focus:ring-green-400"
                />
                <Switch
                 
                  color="success"
                />
                <IconButton type="submit" color="primary">
                  <AddIcon />
                </IconButton>
              </div>
            </Form>
          )}
        </Formik>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="py-3 px-4">Index</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {employeeType&&employeeType.map((items:any,index:number)=>(
            
              <tr className="bg-green-50" key={items.id}>
                <td className="py-3 px-4">
                  
                    {index+1}
                  
                </td>
                <td className="py-3 px-4">{items.name}</td>
                
                <td className="py-3 px-4">
                  <IconButton color="error" >
                    <DeleteIcon />
                  </IconButton>
                </td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
    </Drawer>
  );
}

