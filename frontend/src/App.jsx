import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
const App = () => {
  const token = localStorage.getItem('token');
  return (
    <div className='min-h-screen bg-gray-50'>
      <nav className='bg-white shadow'>
        <div className='max-w-4xl mx-auto p-4 flex justify-between items-center'>
          <Link to='/' className='font-bold'>Smart Resume</Link>
          <div className='space-x-3'>
            {token ? <Link to='/dashboard' className='px-3 py-1 rounded bg-blue-600 text-white'>Dashboard</Link> : <><Link to='/login' className='px-3 py-1 rounded border'>Login</Link><Link to='/register' className='px-3 py-1 rounded border'>Register</Link></>}
          </div>
        </div>
      </nav>
      <div className='max-w-4xl mx-auto p-6'>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/dashboard' element={<Dashboard/>} />
        </Routes>
      </div>
    </div>
  );
};
const Home = ()=> (
  <div className='bg-white p-6 rounded shadow'>
    <h1 className='text-2xl font-bold mb-3'>Smart Resume Builder</h1>
    <p>Login or Register to create and download internship-ready resumes. Includes AI suggestions, templates & PDF export.</p>
  </div>
);
export default App;
