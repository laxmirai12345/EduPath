import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', education: '', career: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  function submit(event) {
    event.preventDefault();
    if (form.password.length < 8) return setError('Choose a password with at least 8 characters.');
    if (form.password !== form.confirm) return setError('Those passwords don’t match yet. Try again.');
    try {
      register({ name: form.name.trim(), email: form.email.trim().toLowerCase(), education: form.education, career: form.career, institution: 'Your school or institution' });
      navigate('/dashboard');
    } catch {
      setError('We couldn’t save your profile. Please try again.');
    }
  }

  return <div className="register-page"><div className="register-aside"><Link to="/" className="auth-logo"><img src="/edupath-logo.svg" alt="EduPath" /></Link><div className="register-aside-content"><div className="register-flower">✳</div><span className="eyebrow eyebrow-light">YOUR STORY, STILL UNWRITTEN</span><h1>There’s no<br />one right way<br />to <em>get there.</em></h1><p>Start where you are. We’ll help you figure out where you’d like to go.</p><div className="aside-stat"><b>12k+</b><span>students exploring what’s possible</span></div></div></div><div className="register-content"><div className="register-card"><div className="auth-mobile-logo"><img src="/edupath-logo.svg" alt="EduPath" /></div><span className="eyebrow">LET’S GET TO KNOW YOU</span><h2>Create your account</h2><p className="auth-subtitle">A few details, then your next chapter begins.</p>{error && <div className="form-alert" role="alert">{error}</div>}<form onSubmit={submit} className="register-form"><label className="field-label">Full name<div className="input-wrap"><Icon name="user" size={18} /><input placeholder="Your name" value={form.name} onChange={update('name')} required minLength="2" autoComplete="name" /></div></label><label className="field-label">Email address<div className="input-wrap"><Icon name="mail" size={18} /><input type="email" placeholder="you@example.com" value={form.email} onChange={update('email')} required autoComplete="email" /></div></label><div className="form-row"><label className="field-label">Password<div className="input-wrap"><Icon name="lock" size={18} /><input type={showPassword ? 'text' : 'password'} placeholder="8+ characters" value={form.password} onChange={update('password')} required minLength="8" autoComplete="new-password" /><button type="button" className="input-action" aria-label="Toggle password visibility" onClick={() => setShowPassword(!showPassword)}><Icon name="eye" size={18} /></button></div></label><label className="field-label">Confirm password<div className="input-wrap"><Icon name="lock" size={18} /><input type={showPassword ? 'text' : 'password'} placeholder="Re-enter password" value={form.confirm} onChange={update('confirm')} required autoComplete="new-password" /></div></label></div><div className="form-row"><label className="field-label">Education level<select value={form.education} onChange={update('education')} required><option value="">Select your level</option><option>High school</option><option>Undergraduate</option><option>Graduate</option><option>Vocational / technical</option><option>Exploring options</option></select></label><label className="field-label">Career interest<select value={form.career} onChange={update('career')} required><option value="">What interests you?</option><option>Technology</option><option>Design & creativity</option><option>Business & marketing</option><option>Health & science</option><option>Still exploring</option></select></label></div><label className="terms-check"><input type="checkbox" required /> <span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.</span></label><button className="button button-primary button-full button-large" type="submit">Create my account <Icon name="arrow" size={18} /></button></form><div className="auth-switch">Already have an account? <Link to="/login">Log in</Link></div></div></div></div>;
}
