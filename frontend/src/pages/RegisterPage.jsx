import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const RegisterPage = () => {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        {error && <div className="bg-rose-100 border border-rose-300 text-rose-700 p-2 rounded mb-2">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="w-full border rounded px-3 py-2" />
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" />
          <button type="submit" className="w-full bg-sky-600 text-white px-3 py-2 rounded">Register</button>
        </form>
        <p className="text-sm mt-3 text-slate-600">Have an account? <Link to="/login" className="text-sky-600">Login</Link></p>
      </div>
    </div>
  );
};

export default RegisterPage;
