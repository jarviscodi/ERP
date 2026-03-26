import React, { useState } from 'react';
import axios from 'axios';
import './CreateUser.css'; // Ensure this is correctly set up.
import { Outlet } from 'react-router-dom';
import {notify} from '../utils/utils'
import { useNavigate } from 'react-router-dom';

const CreateUser = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
  
    name: '',
    email: '',
    role: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await axios.post(`${process.env.REACT_APP_BASE_URL}/user/register`, form);
      notify("success","User created successfully");
      setForm({name: '', email: '', role: '', password: '' });
      navigate("/HR"); // or your desired dashboard route
 // Clear the form
    
    } catch (error) {
      if (error.response && error.response.data) {
        setError(error.response.data.error || 'Failed to create user');
      } else {
        setError('Failed to connect to server');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-user-container">
      <h2>Create User</h2>
      <form onSubmit={handleSubmit}>
      
        <input type="name" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input type="text" name="role" placeholder="Role" value={form.role} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Creating...' : 'Create User'}
        </button>
      </form>
      {error && <p className="error-message">{error}</p>}
      <Outlet/>
    </div>
  );
};

export default CreateUser;