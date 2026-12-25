import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import PhotoImage from '../components/PhotoImage.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const activities = [
  { icon: 'compass', tone: 'activity-mint', title: 'Explored UX / UI Designer', detail: 'Career Explorer · Yesterday', tag: 'Career' },
  { icon: 'book', tone: 'activity-lilac', title: 'Finished Design thinking basics', detail: 'Learning resource · 2 days ago', tag: 'Learning' },
  { icon: 'play', tone: 'activity-peach', title: 'Tried your first career challenge', detail: 'Career Simulator · 4 days ago', tag: 'Milestone' },
];

export default function Dashboard() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(user || {});
  const [saved, setSaved] = useState(false);
  const firstName = user?.name?.split(' ')[0] || 'Alex';

  function saveProfile(event) {
    event.preventDefault();
    updateProfile(draft);
    setEditing(false);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2800);
  }

  return <div className="dashboard-page page-container"><PageHeading eyebrow="YOUR SPACE, YOUR PACE" title={`Good morning, ${firstName}`} description="Look at you, showing up for your future. Here’s where you’re at." action={<button className="button button-outline" onClick={() => { setDraft(user); setEditing(!editing); }}><Icon name="user" size={17} /> Edit profile</button>} />{saved && <div className="success-alert">Your profile has been updated.</div>}
    <div className="dashboard-layout"><div className="dashboard-main"><section className="welcome-card"><PhotoImage className="welcome-avatar" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80" alt="Student profile portrait" /><div className="welcome-info"><span className="welcome-label">STUDENT PROFILE <span className="verified-dot">✓</span></span><h2>{user?.name || 'Alex Morgan'}</h2><p><Icon name="cap" size={16} /> {user?.education || 'Undergraduate'} <span>·</span> {user?.institution || 'Greenfield University'}</p><div className="interest-chip">♡ &nbsp; {user?.career || 'Software Development'}</div></div><div className="profile-score"><div className="score-ring"><strong>72%</strong></div><small>Profile complete</small></div></section>
    {editing && <form className="profile-edit-card" onSubmit={saveProfile}><div className="edit-card-heading"><div><span className="eyebrow">MAKE IT YOURS</span><h3>Edit your profile</h3></div><button className="icon-button" type="button" aria-label="Close profile editor" onClick={() => setEditing(false)}><Icon name="close" /></button></div><div className="form-row"><label className="field-label">Full name<input value={draft.name || ''} onChange={(e) => setDraft({ ...draft, name: e.target.value })} required /></label><label className="field-label">Email address<input type="email" value={draft.email || ''} onChange={(e) => setDraft({ ...draft, email: e.target.value })} required /></label></div><div className="form-row"><label className="field-label">Education level<input value={draft.education || ''} onChange={(e) => setDraft({ ...draft, education: e.target.value })} /></label><label className="field-label">Career interest<input value={draft.career || ''} onChange={(e) => setDraft({ ...draft, career: e.target.value })} /></label></div><button className="button button-primary" type="submit">Save changes</button></form>}
    <section className="dashboard-progress-card"><div className="dash-card-title"><div><span className="eyebrow">KEEP THAT MOMENTUM</span><h3>Your learning journey</h3></div><Link to="/roadmap" className="text-link">View roadmap <Icon name="arrow" size={16} /></Link></div><div className="learning-metrics"><div><strong>68<span>%</span></strong><small>Roadmap complete</small></div><div><strong>12</strong><small>Hours learning</small></div><div><strong>4 <span><Icon name="activity" size={14} /></span></strong><small>Day streak</small></div></div><div className="progress-track large-track"><span style={{ width: '68%' }} /></div><div className="next-task"><span className="task-marker"><Icon name="play" size={17} /></span><div><small>UP NEXT · ABOUT 15 MIN</small><strong>Try a design thinking challenge</strong></div><Link to="/simulator" className="round-arrow"><Icon name="arrow" size={17} /></Link></div></section>
    <section className="dashboard-recommendations"><div className="dash-card-title"><div><span className="eyebrow">A GOOD PLACE TO START</span><h3>Careers for your kind of curious</h3></div><Link to="/careers" className="text-link">Explore all <Icon name="arrow" size={16} /></Link></div><div className="recommendation-row"><div className="career-symbol lilac">✳</div><div className="recommendation-info"><h4>UX / UI Designer</h4><p>Design & creativity · 96% match</p></div><Link to="/careers" className="button button-small button-outline">Take a look <Icon name="arrow" size={14} /></Link></div><div className="recommendation-row"><div className="career-symbol blue">◈</div><div className="recommendation-info"><h4>Product Designer</h4><p>Technology · 91% match</p></div><Link to="/careers" className="button button-small button-outline">Take a look <Icon name="arrow" size={14} /></Link></div></section></div>
    <aside className="dashboard-sidebar"><section className="notification-card"><div className="side-card-heading"><span className="side-icon"><Icon name="bell" size={18} /></span><h3>Little nudges</h3><span className="notification-count">2</span></div><div className="notification-item"><span className="notification-dot" /><div><b>Your weekly reflection is ready</b><small>Take 2 minutes to look back on your week.</small><span>Today · 9:15 am</span></div></div><div className="notification-item"><span className="notification-dot mint-dot" /><div><b>New course in your roadmap</b><small>Intro to Figma & interface design</small><span>Yesterday</span></div></div><Link to="/roadmap" className="notification-link">See your roadmap <Icon name="arrow" size={15} /></Link></section><section className="activity-card"><div className="side-card-heading"><span className="side-icon lilac-side"><Icon name="clock" size={18} /></span><h3>Recently, you…</h3></div><div className="activity-list">{activities.map((item) => <div className="activity-item" key={item.title}><span className={`activity-icon ${item.tone}`}><Icon name={item.icon} size={17} /></span><div><b>{item.title}</b><small>{item.detail}</small></div></div>)}</div><Link to="/resources" className="notification-link">Keep exploring <Icon name="arrow" size={15} /></Link></section><div className="help-card"><span>✳</span><h3>Not sure what’s next?</h3><p>Talk it through with a friendly career guide.</p><Link to="/guidance">Find your person <Icon name="arrow" size={15} /></Link></div></aside></div>
  </div>;
}
