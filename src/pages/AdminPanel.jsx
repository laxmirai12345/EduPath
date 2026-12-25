import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { adminActivities, adminCollections, adminNavigation } from '../data/adminData.js';

const ADMIN_STORAGE_KEY = 'edupath-admin-user';

function readAdmin() {
  try {
    const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Unable to read the saved demo administrator.', error);
    return null;
  }
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError('Enter an email and password to continue.');
      return;
    }
    try {
      const admin = { name: email.trim().split('@')[0].replace(/[._-]/g, ' '), email: email.trim().toLowerCase(), role: 'Platform administrator' };
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(admin));
      onLogin(admin);
      navigate('/admin/dashboard', { replace: true });
    } catch (storageError) {
      console.error('Unable to save the demo administrator session.', storageError);
      setError('This browser could not save the demo session. Check your storage settings and try again.');
    }
  }

  return (
    <div className="admin-login-page">
      <Link to="/" className="admin-login-brand"><img src="/edupath-logo.svg" alt="EduPath" /></Link>
      <form className="admin-login-card" onSubmit={submit}>
        <span className="admin-login-icon"><Icon name="shield" size={23} /></span>
        <span className="eyebrow">EDUPATH ADMINISTRATION</span>
        <h1>Welcome back.</h1>
        <p>Sign in to manage platform content and review student activity.</p>
        {error && <div className="form-alert" role="alert">{error}</div>}
        <label className="field-label">Admin email<div className="input-wrap"><Icon name="mail" size={18} /><input type="email" placeholder="admin@edupath.demo" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></div></label>
        <label className="field-label">Password<div className="input-wrap"><Icon name="lock" size={18} /><input type="password" placeholder="Enter your password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></div></label>
        <button className="button button-primary button-full button-large" type="submit">Sign in to admin <Icon name="arrow" size={17} /></button>
        <div className="admin-demo-note"><Icon name="spark" size={16} /><span>Frontend demo only: any non-empty email and password will open the sample admin panel.</span></div>
        <Link className="admin-back-link" to="/">← Back to EduPath</Link>
      </form>
    </div>
  );
}

function AdminLayout({ user, onLogout, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${menuOpen ? 'admin-sidebar-open' : ''}`}>
        <Link to="/admin/dashboard" className="admin-brand"><img src="/edupath-logo.svg" alt="EduPath" /><span>ADMIN</span></Link>
        <div className="admin-nav-label">WORKSPACE</div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {adminNavigation.map((item) => <NavLink key={item.path} to={item.path} className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={() => setMenuOpen(false)}><Icon name={item.icon} size={18} /><span>{item.label}</span></NavLink>)}
        </nav>
        <div className="admin-sidebar-bottom"><NavLink to="/admin/profile" className={({ isActive }) => `admin-nav-link ${isActive ? 'admin-nav-active' : ''}`} onClick={() => setMenuOpen(false)}><Icon name="settings" size={18} /><span>Profile & settings</span></NavLink><div className="admin-user-mini"><span className="admin-user-avatar">{user?.name?.slice(0, 1).toUpperCase() || 'A'}</span><span><b>{user?.name || 'Admin'}</b><small>Administrator</small></span><button className="icon-button" type="button" aria-label="Sign out" onClick={onLogout}><Icon name="logout" size={17} /></button></div></div>
      </aside>
      {menuOpen && <button className="admin-sidebar-scrim" aria-label="Close admin navigation" onClick={() => setMenuOpen(false)} />}
      <div className="admin-main">
        <header className="admin-topbar"><button className="icon-button admin-menu-toggle" aria-label="Open admin navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" /></button><div className="admin-breadcrumb"><span>EduPath</span><i>/</i><b>Administration</b></div><div className="admin-topbar-actions"><span className="admin-demo-badge"><span /> Demo data</span><Link to="/" className="admin-view-site"><Icon name="external" size={16} /> View student site</Link><span className="admin-topbar-avatar">{user?.name?.slice(0, 1).toUpperCase() || 'A'}</span></div></header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}

function useStoredCollection(config) {
  const [records, setRecords] = useState(() => {
    try {
      const stored = localStorage.getItem(config.storageKey);
      return stored ? JSON.parse(stored) : config.records;
    } catch (error) {
      console.error(`Unable to read demo ${config.singular} records.`, error);
      return config.records;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(config.storageKey, JSON.stringify(records));
    } catch (error) {
      console.error(`Unable to save demo ${config.singular} records.`, error);
    }
  }, [config.storageKey, config.singular, records]);
  return [records, setRecords];
}

function CollectionForm({ config, initial, onSave, onClose }) {
  const [form, setForm] = useState(() => Object.fromEntries(config.fields.map((field) => [field.key, initial?.[field.key] || ''])));
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    if (config.fields.some((field) => field.required && !String(form[field.key] || '').trim())) {
      setError('Complete each required field before saving.');
      return;
    }
    onSave(form);
  }

  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="admin-form-modal" role="dialog" aria-modal="true" aria-labelledby="admin-form-title"><button className="modal-close icon-button" type="button" aria-label="Close form" onClick={onClose}><Icon name="close" /></button><span className="eyebrow">MANAGE PLATFORM CONTENT</span><h2 id="admin-form-title">{initial ? `Edit ${config.singular}` : `Add ${config.singular}`}</h2><form onSubmit={submit}>{error && <div className="form-alert" role="alert">{error}</div>}<div className="admin-form-grid">{config.fields.map((field) => <label className="field-label" key={field.key}>{field.label}{field.type === 'select' ? <select aria-label={field.label} required={field.required} value={form[field.key]} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))}><option value="">Select {field.label.toLowerCase()}</option>{field.options.map((option) => <option key={option}>{option}</option>)}</select> : <input aria-label={field.label} type={field.type || 'text'} value={form[field.key]} required={field.required} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} />}</label>)}</div><div className="admin-form-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary">Save {config.singular}</button></div></form></section></div>;
}

function ManagementPage({ config }) {
  const [records, setRecords] = useStoredCollection(config);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState('');
  const columns = config.fields.map((field) => field.key);
  const visible = useMemo(() => records.filter((record) => {
    const matchesQuery = Object.values(record).join(' ').toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'All' || record[config.filterField] === filter;
    return matchesQuery && matchesFilter;
  }), [records, query, filter, config.filterField]);

  function saveRecord(form) {
    if (editing) {
      setRecords((current) => current.map((record) => record.id === editing.id ? { ...record, ...form } : record));
      setNotice(`${config.singular} updated.`);
    } else {
      setRecords((current) => [{ ...form, id: Date.now() }, ...current]);
      setNotice(`${config.singular} added.`);
    }
    setShowForm(false);
    setEditing(null);
    window.setTimeout(() => setNotice(''), 2400);
  }

  function removeRecord(record) {
    if (!window.confirm(`Delete “${record[columns[0]]}” from this demo list?`)) return;
    setRecords((current) => current.filter((item) => item.id !== record.id));
    setNotice(`${config.singular} deleted.`);
    window.setTimeout(() => setNotice(''), 2400);git push -u origin main
  }

  return <div className="admin-page"><div className="admin-page-heading"><div><span className="eyebrow">CONTENT & OPERATIONS</span><h1>{config.title}</h1><p>{config.description} Changes are stored in this browser for the demonstration.</p></div><button className="button button-primary" onClick={() => { setEditing(null); setShowForm(true); }}><Icon name="plus" size={17} /> Add {config.singular}</button></div>
    {notice && <div className="admin-notice" role="status"><Icon name="check" size={16} />{notice}</div>}
    <section className="admin-table-card"><div className="admin-table-toolbar"><div className="admin-search"><Icon name="search" size={17} /><input aria-label={config.searchPlaceholder} placeholder={config.searchPlaceholder} value={query} onChange={(event) => setQuery(event.target.value)} /></div><label className="admin-filter"><Icon name="filter" size={16} /><span>{config.filterLabel}</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All</option>{config.filterOptions.map((option) => <option key={option}>{option}</option>)}</select></label><span className="admin-record-count">{visible.length} of {records.length} records</span></div>
      <div className="admin-table-scroll"><table className="admin-table"><thead><tr>{config.fields.map((field) => <th key={field.key}>{field.label}</th>)}<th className="admin-actions-heading">Actions</th></tr></thead><tbody>{visible.map((record) => <tr key={record.id}>{columns.map((column) => <td key={column}>{column === 'status' ? <span className={`admin-status status-${String(record[column]).toLowerCase().replace(/[^a-z]+/g, '-')}`}>{record[column]}</span> : <span className={column === columns[0] ? 'admin-primary-cell' : ''}>{record[column]}</span>}</td>)}<td><div className="admin-row-actions"><button type="button" className="admin-action-button" aria-label={`Edit ${record[columns[0]]}`} onClick={() => { setEditing(record); setShowForm(true); }}><Icon name="edit" size={15} /> Edit</button><button type="button" className="admin-action-button delete-action" aria-label={`Delete ${record[columns[0]]}`} onClick={() => removeRecord(record)}><Icon name="trash" size={15} /> Delete</button></div></td></tr>)}</tbody></table></div>
      {!visible.length && <div className="admin-empty-state"><Icon name="search" size={22} /><b>No matching records</b><span>Try a different search or filter.</span></div>}
      <div className="admin-table-footer"><span>Showing {visible.length} {visible.length === 1 ? config.singular : `${config.singular}s`}</span><span>Demo data · Not connected to a backend</span></div>
    </section>
    {showForm && <CollectionForm config={config} initial={editing} onSave={saveRecord} onClose={() => { setShowForm(false); setEditing(null); }} />}
  </div>;
}

function AdminDashboard() {
  const studentConfig = adminCollections.students;
  const [students] = useStoredCollection(studentConfig);
  const [careers] = useStoredCollection(adminCollections.careers);
  const [simulators] = useStoredCollection(adminCollections.simulators);
  const activeCount = students.filter((student) => student.status === 'Active').length;
  const chartData = [{ day: 'Mon', value: 42 }, { day: 'Tue', value: 66 }, { day: 'Wed', value: 51 }, { day: 'Thu', value: 82 }, { day: 'Fri', value: 61 }, { day: 'Sat', value: 37 }, { day: 'Sun', value: 74 }];
  return <div className="admin-page"><div className="admin-page-heading"><div><span className="eyebrow">PLATFORM OVERVIEW</span><h1>Good morning, admin.</h1><p>Here’s what’s happening across your EduPath demo today.</p></div><span className="admin-date-pill"><Icon name="calendar" size={16} /> This week</span></div>
    <div className="admin-stat-grid"><article className="admin-stat-card"><span className="admin-stat-icon stat-teal"><Icon name="users" size={19} /></span><small>Registered students</small><strong>{students.length.toLocaleString()}</strong><span className="admin-stat-note"><b>+12.8%</b> vs. last month</span></article><article className="admin-stat-card"><span className="admin-stat-icon stat-green"><Icon name="activity" size={19} /></span><small>Active students</small><strong>{activeCount.toLocaleString()}</strong><span className="admin-stat-note"><b>+8.2%</b> vs. last month</span></article><article className="admin-stat-card"><span className="admin-stat-icon stat-violet"><Icon name="briefcase" size={19} /></span><small>Career profiles</small><strong>{careers.length}</strong><span className="admin-stat-note">Across 5 categories</span></article><article className="admin-stat-card"><span className="admin-stat-icon stat-amber"><Icon name="play" size={19} /></span><small>Simulator activities</small><strong>{simulators.length}</strong><span className="admin-stat-note">3 published for students</span></article></div>
    <div className="admin-dashboard-grid"><section className="admin-panel-card usage-card"><div className="admin-panel-heading"><div><span className="eyebrow">STUDENT ENGAGEMENT</span><h2>Platform usage</h2></div><span className="chart-legend"><i /> Active sessions</span></div><div className="usage-chart"><div className="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="chart-plot"><div className="chart-grid-lines"><i /><i /><i /><i /><i /></div><div className="chart-bars">{chartData.map((item) => <div className="chart-bar-group" key={item.day}><div className="chart-bar" style={{ height: `${item.value}%` }} title={`${item.value} active sessions`} /><span>{item.day}</span></div>)}</div></div></div><div className="chart-caption"><span><b>1,284</b> sessions this week</span><span className="chart-caption-growth">↑ 14.6%</span></div></section>
      <section className="admin-panel-card activity-panel"><div className="admin-panel-heading"><div><span className="eyebrow">WHAT STUDENTS ARE DOING</span><h2>Recent activity</h2></div><Link to="/admin/reports" className="text-link">View reports <Icon name="arrow" size={14} /></Link></div><div className="admin-activity-list">{adminActivities.map((activity) => <div className="admin-activity-row" key={`${activity.name}-${activity.action}`}><span className={`admin-activity-icon activity-${activity.type.toLowerCase()}`}><Icon name={activity.type === 'Simulator' ? 'play' : activity.type === 'Learning' ? 'book' : activity.type === 'Career' ? 'compass' : 'layers'} size={16} /></span><span><b>{activity.name}</b><small>{activity.action}</small></span><time>{activity.time}</time></div>)}</div></section>
      <section className="admin-panel-card registrations-panel"><div className="admin-panel-heading"><div><span className="eyebrow">LATEST ACCOUNTS</span><h2>Recent registrations</h2></div><Link to="/admin/students" className="text-link">Manage students <Icon name="arrow" size={14} /></Link></div><div className="registration-list">{students.slice(0, 4).map((student) => <div className="registration-row" key={student.id}><span className="admin-user-avatar">{student.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><span><b>{student.name}</b><small>{student.email}</small></span><span className={`admin-status status-${student.status.toLowerCase()}`}>{student.status}</span><time>{student.joined}</time></div>)}</div></section>
      <section className="admin-panel-card category-panel"><div className="admin-panel-heading"><div><span className="eyebrow">PATHWAYS TO EXPLORE</span><h2>Career categories</h2></div><Link to="/admin/careers" className="text-link">Manage careers <Icon name="arrow" size={14} /></Link></div>{['Technology', 'Design', 'Business', 'Education', 'Science'].map((category, index) => <div className="category-usage-row" key={category}><span>{category}</span><div className="progress-track"><span style={{ width: `${90 - index * 13}%` }} /></div><b>{[42, 27, 19, 16, 11][index]}%</b></div>)}</section>
    </div>
    <p className="admin-disclaimer">Dashboard metrics are illustrative sample data for the EduPath frontend demonstration; there is no backend analytics connection.</p>
  </div>;
}

function ReportsPage() {
  const metrics = [{ title: 'Student engagement', value: '72%', change: '+8.4%' }, { title: 'Roadmap completion', value: '64%', change: '+5.1%' }, { title: 'Simulator completion', value: '81%', change: '+12.2%' }, { title: 'Resource saves', value: '438', change: '+16.7%' }];
  return <div className="admin-page"><div className="admin-page-heading"><div><span className="eyebrow">INSIGHTS & PERFORMANCE</span><h1>Reports & analytics</h1><p>Sample platform usage insights for the EduPath demonstration.</p></div><button className="button button-outline" onClick={() => window.print()}><Icon name="download" size={16} /> Print report</button></div><div className="admin-stat-grid">{metrics.map((metric) => <article className="admin-stat-card report-stat-card" key={metric.title}><small>{metric.title}</small><strong>{metric.value}</strong><span className="admin-stat-note"><b>{metric.change}</b> compared to prior period</span></article>)}</div><section className="admin-panel-card report-chart-card"><div className="admin-panel-heading"><div><span className="eyebrow">LAST 7 DAYS</span><h2>Weekly student activity</h2></div><span className="admin-demo-badge"><span /> Sample report</span></div><div className="report-bars">{[48, 62, 55, 81, 68, 40, 73].map((value, index) => <div key={index}><span className="report-bar-value">{value}</span><i style={{ height: `${value}%` }} /><small>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</small></div>)}</div></section><div className="admin-report-note"><Icon name="info" size={17} /><span>Reports are mock data and do not reflect live user activity. No student data is sent to an analytics service.</span></div></div>;
}

function AdminProfile({ user }) {
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', role: user?.role || 'Platform administrator' });
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({ emailUpdates: true, weeklySummary: false });

  function submit(event) {
    event.preventDefault();
    try {
      const updated = { ...user, ...form };
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('edupath-admin-profile-updated', { detail: updated }));
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2500);
    } catch (error) {
      console.error('Unable to save admin profile settings.', error);
    }
  }

  return <div className="admin-page"><div className="admin-page-heading"><div><span className="eyebrow">ACCOUNT PREFERENCES</span><h1>Profile & settings</h1><p>Update your administrator details and demonstration preferences.</p></div></div>{saved && <div className="admin-notice" role="status"><Icon name="check" size={16} />Profile settings saved on this device.</div>}<div className="admin-profile-layout"><section className="admin-panel-card admin-profile-card"><div className="admin-panel-heading"><div><span className="eyebrow">ADMINISTRATOR PROFILE</span><h2>Your account</h2></div><span className="admin-profile-avatar">{form.name.slice(0, 1).toUpperCase() || 'A'}</span></div><form onSubmit={submit}><label className="field-label">Full name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label><label className="field-label">Email address<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label><label className="field-label">Role<input value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} required /></label><button className="button button-primary" type="submit">Save profile <Icon name="check" size={15} /></button></form></section><section className="admin-panel-card admin-settings-card"><span className="eyebrow">DEMO PREFERENCES</span><h2>Notifications</h2><p>Choose which sample notifications you would receive.</p>{[['emailUpdates', 'Content updates', 'Receive a notice when platform content changes.'], ['weeklySummary', 'Weekly summary', 'Receive a sample summary of student engagement.']].map(([key, title, description]) => <label className="admin-setting-row" key={key}><span><b>{title}</b><small>{description}</small></span><input type="checkbox" checked={settings[key]} onChange={(event) => setSettings({ ...settings, [key]: event.target.checked })} /></label>)}<div className="admin-settings-footnote"><Icon name="lock" size={16} /> Settings are stored locally for this browser demo only.</div></section></div></div>;
}

export default function AdminPanel() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(readAdmin);
  useEffect(() => {
    function updateProfile(event) {
      setUser(event.detail);
    }
    window.addEventListener('edupath-admin-profile-updated', updateProfile);
    return () => window.removeEventListener('edupath-admin-profile-updated', updateProfile);
  }, []);

  function logout() {
    localStorage.removeItem(ADMIN_STORAGE_KEY);
    setUser(null);
    navigate('/admin/login', { replace: true });
  }

  if (!user && location.pathname !== '/admin/login') return <Navigate to="/admin/login" replace />;
  if (user && location.pathname === '/admin/login') return <Navigate to="/admin/dashboard" replace />;
  if (!user) return <AdminLogin onLogin={setUser} />;

  return <AdminLayout user={user} onLogout={logout}><Routes>
    <Route path="/admin/dashboard" element={<AdminDashboard />} />
    <Route path="/admin/students" element={<ManagementPage config={adminCollections.students} />} />
    <Route path="/admin/careers" element={<ManagementPage config={adminCollections.careers} />} />
    <Route path="/admin/courses" element={<ManagementPage config={adminCollections.courses} />} />
    <Route path="/admin/simulators" element={<ManagementPage config={adminCollections.simulators} />} />
    <Route path="/admin/knowledge" element={<ManagementPage config={adminCollections.knowledge} />} />
    <Route path="/admin/resources" element={<ManagementPage config={adminCollections.resources} />} />
    <Route path="/admin/reports" element={<ReportsPage />} />
    <Route path="/admin/profile" element={<AdminProfile user={user} />} />
    <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
  </Routes></AdminLayout>;
}
