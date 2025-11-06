import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) { setForm(prev => ({ ...prev, [e.target.name]: e.target.value })); }

  function handleSubmit(e) {
    e.preventDefault();
    const res = login(form);
    if (!res.success) return setError(res.message);
    navigate('/');
  }

  return (
    <div className="row justify-content-center py-5">
      <div className="col-md-6">
        <h4>Login</h4>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label className="form-label">Email</label>
            <input name="email" value={form.email} onChange={handleChange} className="form-control" required />
          </div>
          <div className="mb-2">
            <label className="form-label">Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} className="form-control" required />
          </div>
          <button className="btn btn-primary">Login</button>
        </form>
        <p className="mt-3">Don't have an account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  );
}
