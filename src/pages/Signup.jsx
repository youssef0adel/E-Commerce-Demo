import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const { signup } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) { setForm(prev => ({ ...prev, [e.target.name]: e.target.value })); }

  function handleSubmit(e) {
    e.preventDefault();
    const res = signup(form);
    if (!res.success) return setError(res.message);
    navigate('/');
  }

  return (
    <div className="row justify-content-center py-5">
      <div className="col-md-6">
        <h4>Sign up</h4>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label className="form-label">Name</label>
            <input name="name" value={form.name} onChange={handleChange} className="form-control" required />
          </div>
          <div className="mb-2">
            <label className="form-label">Email</label>
            <input name="email" value={form.email} onChange={handleChange} className="form-control" required />
          </div>
          <div className="mb-2">
            <label className="form-label">Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} className="form-control" required />
          </div>
          <button className="btn btn-primary">Create account</button>
        </form>
      </div>
    </div>
  );
}
