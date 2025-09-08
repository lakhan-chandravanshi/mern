import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '../api/axios';

const CreateShop = () => {
  return (
    <div>
      <h2>Create Shop</h2>
      <Formik initialValues={{name:'',description:''}}
        validationSchema={Yup.object({name:Yup.string().required('Required')})}
        onSubmit={async (values, {setSubmitting, resetForm})=>{
          try{
            const token = localStorage.getItem('token');
            const res = await api.post('/api/shops', values, {headers:{Authorization:'Bearer '+token}});
            alert('Shop created: ' + res.data.name);
            resetForm();
          }catch(err){ alert(err.response?.data?.message || err.message); }
          finally{ setSubmitting(false); }
        }}>
        <Form>
          <div><label>Name</label><Field name='name'/><ErrorMessage name='name'/></div>
          <div><label>Description</label><Field name='description'/></div>
          <button type='submit'>Create</button>
        </Form>
      </Formik>
    </div>
  )
}
export default CreateShop;
