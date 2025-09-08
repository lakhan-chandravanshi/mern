import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '../api/axios';

const Register = () => {
  return (
    <div>
      <h2>Register</h2>
      <Formik initialValues={{name:'',email:'',password:''}}
        validationSchema={Yup.object({
          name: Yup.string().required('Required'),
          email: Yup.string().email('Invalid').required('Required'),
          password: Yup.string().min(6,'Min 6').required('Required')
        })}
        onSubmit={async (values, {setSubmitting, resetForm})=>{
          try{
            const res = await api.post('/api/auth/register', values);
            alert('Registered: ' + res.data.user.email);
            resetForm();
          }catch(err){
            alert(err.response?.data?.message || err.message);
          }finally{ setSubmitting(false); }
        }}>
        <Form>
          <div><label>Name</label><Field name='name'/><ErrorMessage name='name'/></div>
          <div><label>Email</label><Field name='email'/><ErrorMessage name='email'/></div>
          <div><label>Password</label><Field name='password' type='password'/><ErrorMessage name='password'/></div>
          <button type='submit'>Register</button>
        </Form>
      </Formik>
    </div>
  )
}
export default Register;
