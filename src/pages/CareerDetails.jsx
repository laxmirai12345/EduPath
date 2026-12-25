import { Link, Navigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import PhotoImage from '../components/PhotoImage.jsx';
import { careers } from '../data/careers.js';

export default function CareerDetails() {
  const { slug } = useParams();
  const career = careers.find((item) => item.slug === slug);
  if (!career) return <Navigate to="/careers" replace />;

  return (
    <div className="page-container career-detail-page">
      <Link to="/careers" className="text-link career-back-link"><Icon name="arrow" size={15} /> Back to career explorer</Link>
      <section className="career-detail-hero">
        <PhotoImage src={career.image} alt={`${career.title} professional at work`} className="career-detail-photo" />
        <div className="career-detail-overlay" />
        <div className="career-detail-title">
          <span className="detail-category">{career.category} · {career.match} interest fit</span>
          <h1>{career.title}</h1>
          <p>{career.description}</p>
        </div>
      </section>
      <div className="career-detail-layout">
        <div className="career-detail-main">
          <section className="detail-content-card">
            <span className="eyebrow">THE ROLE</span>
            <h2>Make a difference through your work.</h2>
            <p>{career.description} People in this field work with teams, keep learning as tools change, and use their strengths to solve practical problems.</p>
            <h3>Skills you might use</h3>
            <div className="career-skill-list">{career.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </section>
          <section className="detail-content-card">
            <span className="eyebrow">EDUCATION & QUALIFICATIONS</span>
            <h2>Different routes can lead here.</h2>
            <p>{career.qualification} Requirements vary by employer and location, so check local course and professional guidance before making decisions.</p>
            <div className="qualification-callout"><Icon name="cap" size={20} /><span><b>Start where you are</b><small>Explore introductory courses, personal projects, and conversations with people in the field.</small></span></div>
          </section>
          <section className="detail-content-card">
            <span className="eyebrow">CAREER OPPORTUNITIES</span>
            <h2>Room to explore and grow.</h2>
            <div className="opportunity-list">{career.opportunities.map((role) => <div key={role}><Icon name="arrow" size={16} /><span>{role}</span></div>)}</div>
          </section>
        </div>
        <aside className="career-detail-aside">
          <section className="career-fact-card"><span className="eyebrow">A QUICK SNAPSHOT</span><div><small>Career field</small><b>{career.category}</b></div><div><small>Typical US salary range</small><b>{career.salary}</b></div><div><small>Interest match (demo)</small><b>{career.match}</b></div><p>Salary and match information is sample data for this project demonstration, not a guarantee or personalised assessment.</p></section>
          <section className="career-fact-card learning-resources-card"><span className="eyebrow">LEARNING RESOURCES</span><h3>Take a closer look</h3>{career.resources.map((resource) => <Link key={resource} to="/resources"><Icon name="book" size={16} /><span>{resource}</span><Icon name="arrow" size={14} /></Link>)}<Link to="/roadmap" className="button button-primary button-full">Build my roadmap <Icon name="arrow" size={16} /></Link></section>
          <Link to="/simulator" className="detail-simulator-link"><span className="side-icon"><Icon name="play" size={17} /></span><span><b>Try a career activity</b><small>Get a feel for the work in a low-stakes challenge.</small></span><Icon name="arrow" size={16} /></Link>
        </aside>
      </div>
    </div>
  );
}
