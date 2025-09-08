import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '../api/axios';

const CreateProduct = () => {
  return (
    <div>
      <h2>Create Product</h2>
      <Formik initialValues={{shopId:'',name:'',price:''}}
        validationSchema={Yup.object({shopId:Yup.string().required('Required'), name:Yup.string().required('Required')})}
        onSubmit={async (values, {setSubmitting, resetForm})=>{
          try{
            const token = localStorage.getItem('token');
            const payload = {...values, price: Number(values.price || 0)};
            const res = await api.post('/api/products', payload, {headers:{Authorization:'Bearer '+token}});
            alert('Product created: ' + res.data.name);
            resetForm();
          }catch(err){ alert(err.response?.data?.message || err.message); }
          finally{ setSubmitting(false); }
        }}>
        <Form>
          <div><label>Shop ID</label><Field name='shopId'/><ErrorMessage name='shopId'/></div>
          <div><label>Name</label><Field name='name'/><ErrorMessage name='name'/></div>
          <div><label>Price</label><Field name='price' type='number'/></div>
          <button type='submit'>Create Product</button>
        </Form>
      </Formik>
    </div>
  )
}
export default CreateProduct;
