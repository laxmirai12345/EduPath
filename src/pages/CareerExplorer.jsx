import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import PhotoImage from '../components/PhotoImage.jsx';
import { careers } from '../data/careers.js';

const categories = ['All fields', 'Technology', 'Design', 'Business', 'Education', 'Science'];

export default function CareerExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All fields');
  const filtered = useMemo(() => careers.filter((career) => (category === 'All fields' || career.category === category) && `${career.title} ${career.category} ${career.skills.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  return <div className="page-container explorer-page"><PageHeading eyebrow="THE WORLD IS WIDE OPEN" title="Find work that feels like you." description="Curiosity is a great place to start. Explore a few possibilities, then follow the ones that make you want to know more." action={<span className="results-pill">{filtered.length} paths to explore</span>} />
    <div className="explorer-banner"><div className="banner-spark">✳</div><div><b>Not sure where to begin?</b><p>Try a few interests or skills in search. There’s no wrong first click.</p></div><span className="banner-quote">“</span></div>
    <div className="career-tools"><div className="search-field"><Icon name="search" size={19} /><input placeholder="Try “creative”, “helping people”, or “technology”" value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>⌘ K</kbd></div><div className="filter-label"><Icon name="filter" size={17} /> Filter by</div><div className="category-pills">{categories.map((item) => <button key={item} className={category === item ? 'category-pill active' : 'category-pill'} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
    <div className="career-results-heading"><div><span className="eyebrow">A FEW DIRECTIONS TO CONSIDER</span><h2>{query ? `Results for “${query}”` : category === 'All fields' ? 'Careers with room to grow' : `${category} careers`}</h2></div><span className="muted-count">Sorted by your interests</span></div>
    {filtered.length ? <div className="career-explorer-grid">{filtered.map((career) => <article className="explorer-card" key={career.title}><Link className="explorer-photo-link" to={`/careers/${career.slug}`} aria-label={`View ${career.title} details`}><PhotoImage src={career.image} alt={`${career.title} at work`} className="career-photo" /></Link><div className="explorer-card-top"><div className={`career-symbol ${career.tint}`}>{career.icon}</div><span className="match-tag">{career.match} fit</span></div><span className="career-category">{career.category}</span><h3>{career.title}</h3><p>{career.description}</p><div className="career-skill-list">{career.skills.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="explorer-card-footer"><span><small>Typical US salary</small><b>{career.salary}</b></span><Link className="button button-small button-outline" to={`/careers/${career.slug}`}>View details <Icon name="arrow" size={15} /></Link></div></article>)}</div> : <div className="empty-state"><span>✳</span><h3>No paths found just yet</h3><p>Try a different search or open up the category filters.</p><button className="button button-outline" onClick={() => { setQuery(''); setCategory('All fields'); }}>Clear filters</button></div>}
  </div>;
}
