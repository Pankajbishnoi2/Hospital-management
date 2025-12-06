import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Switch from '@mui/material/Switch';
import { Formik, Form, Field } from 'formik';
import { toast } from 'react-toastify';
import { useState } from 'react';
import {
  useCreateServiceTypeMutation,
  useDeleteServiceTypeMutation,
  useGetServiceTypeQuery,
  useUpdateServiceTypeMutation,
} from '../../../store/services/service/serviceTypeQuery';

interface ServiceTypeData {
  id: number;
  name: string;
  status: boolean;
}

export default function ServiceTypeDrawer({
  open,
  setOpen,
  
}: {
  open: boolean;
  setOpen: (i: boolean) => void;
  
}) {
  const { data, refetch } = useGetServiceTypeQuery();
  const serviceTypeList = data?.data || [];

  const [updateService] = useUpdateServiceTypeMutation();
  const [createServiceType] = useCreateServiceTypeMutation();
  const [remove] = useDeleteServiceTypeMutation();

  const [editItem, setEditItem] = useState<ServiceTypeData | null>(null);

  const handleSubmit = async (values: any, { resetForm }: any) => {
    try {
      if (editItem) {
        const response = await updateService({ id: editItem.id, ...values });
        if (response?.data?.code === 200) {
          toast.success(response.data.messages[0] || 'ServiceType Updated Successfully');
        } else {
          toast.error("Failed to update");
        }
      } else {
        const response = await createServiceType(values);
        if (response?.data?.code === 200) {
          toast.success(response.data.messages[0] || 'ServiceType Added Successfully');
        } else {
          toast.error("Failed to create");
        }
      }
      await refetch();
      setEditItem(null);
      resetForm();
    } catch (err) {
      toast.error("Operation Failed");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await remove(id);
      if (response) {
        toast.success('ServiceType Deleted Successfully');
        await refetch();
      }
    } catch (err) {
      toast.error('Failed to Delete Service Type');
    }
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={() => {
        setOpen(false);
        setEditItem(null);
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
           Service Type
          </h2>
        </div>

        <Formik
          enableReinitialize
          initialValues={{
            name: editItem?.name || '',
            status: editItem?.status ?? true
          }}
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue }) => (
            <Form>
              <div className="flex items-center gap-4 mb-6 mt-4 ml-10">
                <Field
                  name="name"
                  placeholder="Name"
                  className="border rounded-md px-4 py-2 w-full max-w-xs outline-none focus:ring-2 focus:ring-green-400"
                />
                <Switch
                  checked={values.status}
                  onChange={() => setFieldValue('status', !values.status)}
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
              <th className="py-3 px-4">Edit</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {serviceTypeList.map((item: ServiceTypeData) => (
              <tr className="bg-green-50" key={item.id}>
                <td className="py-3 px-4">
                  <IconButton color="secondary" onClick={() => setEditItem(item)}>
                    <EditIcon />
                  </IconButton>
                </td>
                <td className="py-3 px-4">{item.name}</td>
                <td className="py-3 px-4">
                  <Switch checked={item.status} disabled color="success" />
                </td>
                <td className="py-3 px-4">
                  <IconButton color="error" onClick={() => handleDelete(item.id)}>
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
