import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '../api/axios';

const Login = () => {
  return (
    <div>
      <h2>Login</h2>
      <Formik initialValues={{email:'',password:''}}
        validationSchema={Yup.object({
          email: Yup.string().email('Invalid').required('Required'),
          password: Yup.string().required('Required')
        })}
        onSubmit={async (values, {setSubmitting})=>{
          try{
            const res = await api.post('/api/auth/login', values);
            localStorage.setItem('token', res.data.token);
            alert('Logged in: ' + res.data.user.email);
          }catch(err){
            alert(err.response?.data?.message || err.message);
          }finally{ setSubmitting(false); }
        }}>
        <Form>
          <div><label>Email</label><Field name='email'/><ErrorMessage name='email'/></div>
          <div><label>Password</label><Field name='password' type='password'/><ErrorMessage name='password'/></div>
          <button type='submit'>Login</button>
        </Form>
      </Formik>
    </div>
  )
}
export default Login;
