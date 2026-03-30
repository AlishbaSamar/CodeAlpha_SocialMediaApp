import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      localStorage.setItem('userId', '');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        {error && <div className="bg-rose-100 border border-rose-300 text-rose-700 p-2 rounded mb-2">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" />
          <button type="submit" className="w-full bg-sky-600 text-white px-3 py-2 rounded">Login</button>
        </form>
        <p className="text-sm mt-3 text-slate-600">No account? <Link to="/register" className="text-sky-600">Register</Link></p>
      </div>
    </div>
  );
};

export default LoginPage;
