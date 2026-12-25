import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const roadmapKey = 'edupath-roadmap-tasks';

function getProgress() {
  try {
    const tasks = JSON.parse(localStorage.getItem(roadmapKey) || '[]');
    return tasks.length ? Math.round(tasks.filter((task) => task.done).length / tasks.length * 100) : 40;
  } catch (error) {
    console.error('Unable to read learning progress for the profile.', error);
    return 40;
  }
}

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ ...user });
  const [saved, setSaved] = useState(false);
  const progress = getProgress();

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function save(event) {
    event.preventDefault();
    updateProfile(form);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="page-container profile-page">
      <PageHeading eyebrow="YOUR STUDENT PROFILE" title="A little more about you." description="Keep your details up to date and see the learning progress you’ve made so far." />
      {saved && <div className="success-alert" role="status">Your profile details have been saved on this device.</div>}
      <div className="profile-layout">
        <section className="profile-card profile-form-card">
          <div className="profile-card-heading"><div className="profile-initials">{user?.name?.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'EP'}</div><div><span className="eyebrow">PERSONAL INFORMATION</span><h2>{user?.name || 'Student'}</h2><p>{user?.email}</p></div></div>
          <form onSubmit={save}>
            <div className="form-row"><label className="field-label">Full name<input value={form.name || ''} onChange={(event) => update('name', event.target.value)} required minLength="2" /></label><label className="field-label">Email address<input type="email" value={form.email || ''} onChange={(event) => update('email', event.target.value)} required /></label></div>
            <div className="form-row"><label className="field-label">Education level<select value={form.education || ''} onChange={(event) => update('education', event.target.value)}><option>High school</option><option>Undergraduate</option><option>Graduate</option><option>Vocational / technical</option><option>Exploring options</option></select></label><label className="field-label">School or institution<input value={form.institution || ''} onChange={(event) => update('institution', event.target.value)} /></label></div>
            <label className="field-label">Career interest<input value={form.career || ''} onChange={(event) => update('career', event.target.value)} placeholder="What are you curious about?" /></label>
            <button type="submit" className="button button-primary">Save profile <Icon name="check" size={16} /></button>
          </form>
        </section>
        <aside className="profile-side-column">
          <section className="profile-card profile-progress-card"><span className="eyebrow">YOUR LEARNING PROGRESS</span><div className="profile-progress-number">{progress}<small>%</small></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><p>You’re building momentum one small step at a time. Your roadmap progress is saved in this browser.</p><Link className="button button-outline button-full" to="/roadmap">Open my roadmap <Icon name="arrow" size={15} /></Link></section>
          <section className="profile-card profile-shortcuts"><span className="eyebrow">QUICK LINKS</span><Link to="/dashboard"><Icon name="chart" size={17} /> Student dashboard <Icon name="arrow" size={15} /></Link><Link to="/guidance"><Icon name="compass" size={17} /> Personal guidance <Icon name="arrow" size={15} /></Link><Link to="/assistant"><Icon name="spark" size={17} /> Ask your EduPath guide <Icon name="arrow" size={15} /></Link></section>
        </aside>
      </div>
    </div>
  );
}
