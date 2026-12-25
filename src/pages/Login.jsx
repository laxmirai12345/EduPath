import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    if (!email.trim() || !password) return setError('Enter your email and password to continue.');
    try {
      login(email.trim().toLowerCase());
      if (remember) localStorage.setItem('edupath-remember', 'true');
      setError('');
      navigate('/dashboard');
    } catch (storageError) {
      setError('We couldn’t save your session. Please check your browser storage settings.');
    }
  }

  return <div className="auth-page"><div className="auth-art"><Link to="/" className="auth-logo"><img src="/edupath-logo.svg" alt="EduPath" /></Link><div className="auth-art-copy"><span className="eyebrow eyebrow-light">A FUTURE THAT FEELS LIKE YOURS</span><h1>Good to have<br />you <em>back.</em></h1><p>Your next step is waiting. Let’s pick up right where you left off.</p><div className="auth-quote"><span>“</span><p>I went from feeling totally stuck to having a plan I’m genuinely excited about.</p><small>— Maya, EduPath student</small></div></div><div className="auth-art-decoration">✳</div></div><div className="auth-form-side"><form className="auth-form" onSubmit={submit}><div className="auth-mobile-logo"><img src="/edupath-logo.svg" alt="EduPath" /></div><span className="eyebrow">WELCOME BACK</span><h2>Log in to EduPath</h2><p className="auth-subtitle">Your journey is right where you left it.</p>{error && <div className="form-alert" role="alert">{error}</div>}<label className="field-label">Email address<div className="input-wrap"><Icon name="mail" size={18} /><input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></div></label><label className="field-label">Password<div className="input-wrap"><Icon name="lock" size={18} /><input type={showPassword ? 'text' : 'password'} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /><button className="input-action" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}><Icon name="eye" size={18} /></button></div></label><div className="form-options"><label className="checkbox-label"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label><button type="button" className="inline-link" onClick={() => setError('Password reset is available by contacting your EduPath advisor.')}>Forgot password?</button></div><button className="button button-primary button-full button-large" type="submit">Log in <Icon name="arrow" size={18} /></button><div className="auth-switch">New to EduPath? <Link to="/register">Create an account</Link></div><div className="demo-hint"><Icon name="spark" size={17} /> Demo mode: any valid email and password will work.</div></form></div></div>;
}
