import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PhotoImage from '../components/PhotoImage.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const features = [
  { icon: 'compass', number: '01', title: 'Find your direction', text: 'Explore careers that fit your strengths, interests, and the life you want to build.', link: '/careers', label: 'Explore careers' },
  { icon: 'spark', number: '02', title: 'Learn with a plan', text: 'Turn big ambitions into small, achievable steps with a roadmap made for you.', link: '/roadmap', label: 'Build your roadmap' },
  { icon: 'play', number: '03', title: 'Try before you choose', text: 'Get a feel for real-world work through practical, bite-sized career challenges.', link: '/simulator', label: 'Try a simulation' },
];

const careerMatches = [
  { title: 'UX / UI Designer', field: 'Design & Creativity', match: '96%', icon: '✳', tint: 'lilac', skills: 'Design thinking · Figma', image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=80' },
  { title: 'Product Designer', field: 'Technology', match: '91%', icon: '◈', tint: 'blue', skills: 'Prototyping · Research', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80' },
  { title: 'Digital Marketer', field: 'Business & Marketing', match: '88%', icon: '↗', tint: 'peach', skills: 'Storytelling · Analytics', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80' },
];

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="hero-pill"><span className="pulse-dot" /> YOUR FUTURE STARTS WITH A LITTLE CURIOSITY</span>
          <h1>Discover Your Path.<br /><span>Build Your Future.</span></h1>
          <p>Big decisions feel easier when you don’t have to make them alone. Find careers that fit, learn what matters, and take your next step with confidence.</p>
          <div className="hero-buttons">
            <Link to="/careers" className="button button-primary button-large">Explore careers <Icon name="arrow" size={18} /></Link>
            <Link to={isAuthenticated ? '/dashboard' : '/register'} className="button button-outline button-large"><span className="play-small">▶</span> Start your journey</Link>
          </div>
          <div className="hero-social-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>12,000+ students</strong><small>finding their way forward</small></div><div className="proof-divider" /><div className="rating"><b>★★★★★</b><small>4.9 / 5 student rating</small></div></div>
        </div>
        <div className="hero-art">
          <PhotoImage className="hero-photo" src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85" alt="University students studying together around a laptop" />
          <div className="hero-note note-top"><span className="note-icon mint-note"><Icon name="chart" size={18} /></span><span><b>Your potential</b><small>is bigger than you think</small></span><i>↗</i></div>
          <div className="hero-note note-bottom"><span className="note-icon dark-note"><Icon name="spark" size={18} /></span><span><b>One step at a time</b><small>Your roadmap is ready</small></span><span className="note-check"><Icon name="check" size={15} /></span></div>
        </div>
      </section>

      <section className="home-trust"><span>YOUR NEXT CHAPTER, MADE CLEARER</span><div><b>Explore</b><i>✳</i><b>Learn</b><i>✳</i><b>Grow</b><i>✳</i><b>Thrive</b></div></section>

      <section className="section-block feature-section">
        <div className="section-heading"><div><span className="eyebrow">A LITTLE HELP GOES A LONG WAY</span><h2>More than advice.<br /><em>A way forward.</em></h2></div><p>EduPath brings all the pieces together, so you can spend less time worrying about what’s next — and more time becoming who you want to be.</p></div>
        <div className="feature-grid">{features.map((feature) => <article className="feature-card" key={feature.number}><div className="feature-card-top"><span className="feature-icon"><Icon name={feature.icon} size={22} /></span><span className="feature-number">{feature.number}</span></div><h3>{feature.title}</h3><p>{feature.text}</p><Link to={feature.link}>{feature.label} <Icon name="arrow" size={16} /></Link></article>)}</div>
      </section>

      <section className="how-section">
        <div className="how-photo"><PhotoImage src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85" alt="Students collaborating on a project in a bright learning space" /></div>
        <div className="how-copy"><span className="eyebrow">HOW EDUPATH WORKS</span><h2>A clearer next step,<br /><em>at your own pace.</em></h2><p>No pressure to have it all figured out. Start with what interests you and let your plan grow as you do.</p><ol className="how-steps"><li><span>01</span><div><b>Get to know yourself</b><small>Explore your interests, values, and strengths.</small></div></li><li><span>02</span><div><b>Discover possibilities</b><small>Meet careers and try real-world mini challenges.</small></div></li><li><span>03</span><div><b>Make a plan that moves</b><small>Build skills in small, achievable steps.</small></div></li></ol><Link className="text-link" to={isAuthenticated ? '/dashboard' : '/register'}>Take your first step <Icon name="arrow" size={16} /></Link></div>
      </section>

      <section className="match-section">
        <div className="section-heading"><div><span className="eyebrow">A FEW PLACES TO START</span><h2>Careers that feel<br /><em>a little like you.</em></h2></div><Link to="/careers" className="text-link">See all careers <Icon name="arrow" size={17} /></Link></div>
        <p className="section-intro">Based on what students with your interests tend to love — not a box you have to fit into.</p>
        <div className="career-match-grid">{careerMatches.map((career) => <article className="match-card" key={career.title}><PhotoImage className="match-photo" src={career.image} alt={`${career.title} career`} /><div className={`career-symbol ${career.tint}`}>{career.icon}</div><span className="match-tag">{career.match} match</span><h3>{career.title}</h3><p>{career.field}</p><div className="match-skills">{career.skills}</div><Link to="/careers" aria-label={`Learn about ${career.title}`}><Icon name="arrow" size={18} /></Link></article>)}</div>
      </section>

      <section className="progress-promo">
        <div className="progress-promo-copy"><span className="eyebrow eyebrow-light">SMALL STEPS. BIG MOMENTUM.</span><h2>Your future isn’t<br />a finish line. It’s a journey.</h2><p>Keep track of what you’ve learned, celebrate every little win, and see how far you’ve already come.</p><Link className="button button-white" to={isAuthenticated ? '/dashboard' : '/register'}>{isAuthenticated ? 'Open my dashboard' : 'Make it your journey'} <Icon name="arrow" size={17} /></Link></div>
        <div className="progress-preview"><div className="preview-head"><div><small>THIS WEEK</small><h3>You’re on a roll, {user?.name?.split(' ')[0] || 'Alex'} <Icon name="spark" size={13} /></h3></div><span className="streak-badge"><Icon name="activity" size={14} /> 4 day streak</span></div><div className="preview-progress"><span>Roadmap progress</span><b>68%</b><div className="progress-track"><span style={{ width: '68%' }} /></div></div><div className="preview-steps"><div className="preview-step done"><span><Icon name="check" size={14} /></span><div><b>Know your strengths</b><small>Completed · 2 days ago</small></div><strong>✓</strong></div><div className="preview-step done"><span><Icon name="check" size={14} /></span><div><b>Explore creative careers</b><small>Completed · Yesterday</small></div><strong>✓</strong></div><div className="preview-step current"><span>03</span><div><b>Try a design challenge</b><small>Up next · About 15 min</small></div><Icon name="arrow" size={16} /></div></div></div>
      </section>

      <section className="testimonial-section"><span className="eyebrow">A LITTLE PROGRESS GOES A LONG WAY</span><h2>Real students. <em>New possibilities.</em></h2><div className="testimonial-grid"><article><div className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“I thought I had to pick the perfect career right away. EduPath helped me find small ways to explore first.”</blockquote><div className="testimonial-person"><span className="testimonial-avatar avatar-sage">AM</span><span><b>Amara M.</b><small>First-year student</small></span></div></article><article><div className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“The roadmap made learning feel possible. I can see what I’ve done and what I want to try next.”</blockquote><div className="testimonial-person"><span className="testimonial-avatar avatar-sand">JL</span><span><b>Jamie L.</b><small>Exploring design</small></span></div></article><article><div className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Trying a career activity made the idea of working in technology feel much less intimidating.”</blockquote><div className="testimonial-person"><span className="testimonial-avatar avatar-lilac">RS</span><span><b>Riley S.</b><small>Future developer</small></span></div></article></div><p className="testimonial-disclaimer">Student stories are illustrative examples created for this platform demo.</p></section>

      <section className="home-cta"><div className="cta-flower">✳</div><span className="eyebrow">YOU DON’T HAVE TO HAVE IT ALL FIGURED OUT</span><h2>Just take the <em>first step.</em></h2><p>Wherever you’re starting from, there’s a path that’s yours to make.</p><Link to={isAuthenticated ? '/dashboard' : '/register'} className="button button-primary button-large">Let’s find it together <Icon name="arrow" size={18} /></Link></section>
    </div>
  );
}
