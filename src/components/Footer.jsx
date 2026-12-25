import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-wordmark"><img src="/edupath-mark.png" alt="" /><span>EduPath</span></Link>
          <p>Helping every student find the confidence and clarity to shape a future they love.</p>
        </div>
        <div><h4>Explore</h4><Link to="/careers">Career explorer</Link><Link to="/resources">Learning resources</Link><Link to="/simulator">Career simulator</Link></div>
        <div><h4>Guidance</h4><Link to="/assistant">AI career guide</Link><Link to="/guidance">Talk to an expert</Link><Link to="/roadmap">Your roadmap</Link></div>
        <div className="footer-note"><span className="footer-dot" /> A little direction can change everything.</div>
      </div>
      <div className="footer-bottom"><span>© 2026 EduPath. Your future, your way.</span><span>Made for curious minds. <Link to="/admin/login">Admin portal</Link></span></div>
    </footer>
  );
}
