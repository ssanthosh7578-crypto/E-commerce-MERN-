import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import './Login.css';
import { create } from '../Components/component';

const Login = () => {
  const{setIsLoggedin,handleuser}=useContext(create);
  const navigate = useNavigate();
  const [state, setState] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      if (state === 'signin') {
        const res = await axios.post(
          "http://localhost:1000/api/auth/register",
          { name, email, password },
          { withCredentials: true }
        );

        if (res.data.success) {
          toast.success("Successfully registered");
          setEmail('')
          setPassword('')
          setState('login'); 
        } else {
          toast.error(res.data.message || "Invalid credentials");
        }
      } else {
        const res = await axios.post(
          "http://localhost:1000/api/auth/login",
          { email, password },
          { withCredentials: true }
        );

        if (res.data.success) {
          toast.success("Successfully logged in");
          setIsLoggedin(true)
          handleuser()
          navigate('/'); 
        } else {
          toast.error(res.data.message || "Invalid credentials");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  }

  return (
    <div className='form-container'>
      <form onSubmit={handlesubmit}>
        {state === 'signin' ? <h2>SIGN-IN</h2> : <h2>LOG-IN</h2>}<br/>
        {state === 'signin' && (
          <input
            type='text'
            placeholder='Enter your name'
            value={name}
            onChange={e => setName(e.target.value)}
          />
        )}<br/>
        <input
          type='text'
          placeholder='Enter your email'
          value={email}
          onChange={e => setEmail(e.target.value)}
        /><br/>
        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={e => setPassword(e.target.value)}
        /><br/>
        <button type='submit'>
          {state === 'signin' ? 'Sign-in' : 'Log-in'}
        </button><br/>
        {state === 'login' ? (
          <p>
            You don't have an account{' '}
            <span onClick={() => setState('signin')} style={{ color: 'blue', cursor: 'pointer' }}>Sign-in</span>
          </p>
        ) : (
          <p>
            Already have an account{' '}
            <span onClick={() => setState('login')} style={{ color: 'blue', cursor: 'pointer' }}>Login</span>
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;
