import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import PhotoImage from '../components/PhotoImage.jsx';
import { careers } from '../data/careers.js';

const interestOptions = ['Technology', 'Design', 'Business', 'Education', 'Science'];
const strengthOptions = ['Creative thinking', 'Helping people', 'Solving puzzles', 'Working with data', 'Making things'];

const experts = [
  { name: 'Jordan Lee', role: 'Career & college counsellor', focus: 'Career clarity · Education planning', initials: 'JL', color: 'expert-green', bio: 'Jordan helps students connect what they care about with career and learning options that fit their lives.', times: ['Today · 2:30 pm', 'Tomorrow · 10:00 am', 'Thu · 4:00 pm'] },
  { name: 'Priya Sharma', role: 'Creative careers mentor', focus: 'Design · Portfolio · Creative paths', initials: 'PS', color: 'expert-peach', bio: 'Priya is a product designer who loves helping emerging creatives find their voice and build a first portfolio.', times: ['Tomorrow · 1:00 pm', 'Wed · 3:30 pm', 'Fri · 11:00 am'] },
  { name: 'Sam Rivera', role: 'Technology pathway guide', focus: 'Technology · Skills · First roles', initials: 'SR', color: 'expert-blue', bio: 'Sam makes technology careers feel less mysterious and helps students find approachable ways to start learning.', times: ['Today · 5:00 pm', 'Thu · 9:30 am', 'Fri · 2:00 pm'] },
];

export default function Guidance() {
  const [interests, setInterests] = useState(['Technology', 'Design']);
  const [strengths, setStrengths] = useState(['Creative thinking']);
  const [workStyle, setWorkStyle] = useState('A mix of focused and collaborative time');
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [booking, setBooking] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const suggestedCareers = useMemo(() => careers.filter((career) => (!interests.length || interests.includes(career.category)) && (!strengths.length || career.skills.some((skill) => strengths.some((strength) => skill.toLowerCase().includes(strength.split(' ')[0].toLowerCase())) || career.category === 'Design' && strengths.includes('Creative thinking')))).slice(0, 3), [interests, strengths]);

  function toggleSelection(items, setItems, value) {
    setItems((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  }

  function openBooking(expert) {
    setSelectedExpert(expert);
    setSelectedTime('');
    setConfirmed(false);
  }

  function confirmBooking(event) {
    event.preventDefault();
    if (!selectedTime) return;
    setBooking({ name: selectedExpert.name, time: selectedTime });
    setConfirmed(true);
  }

  return <div className="page-container guidance-page"><PageHeading eyebrow="A REAL PERSON, IN YOUR CORNER" title="Sometimes a conversation is the next step." description="Meet friendly guides who can listen, share a little perspective, and help you see new possibilities." />
    {booking && !selectedExpert && <div className="booking-banner"><span><Icon name="check" size={18} /></span><div><b>Your chat with {booking.name} is on the calendar!</b><p>{booking.time} · A confirmation has been saved in this demo.</p></div><button className="icon-button" aria-label="Dismiss confirmation" onClick={() => setBooking(null)}><Icon name="close" size={17} /></button></div>}
    <div className="guidance-intro"><span className="guidance-quote-mark">“</span><div><p>You don’t need to arrive with a perfect question. Sometimes it’s enough to say, <em>“I’m not sure what comes next.”</em></p><span>We’ll figure out a place to start together.</span></div><div className="guidance-intro-plant">✿</div></div>
    <section className="guidance-profile">
      <div className="guidance-profile-heading"><div><span className="eyebrow">START WITH WHAT MATTERS TO YOU</span><h2>Your interests, skills, and preferences.</h2><p>Choose a few things that sound like you. These sample suggestions are a starting point, not a test.</p></div><span className="side-icon"><Icon name="compass" size={20} /></span></div>
      <div className="guidance-preference-grid"><div><b>What are you curious about?</b><div className="preference-options">{interestOptions.map((item) => <button type="button" aria-pressed={interests.includes(item)} className={`preference-chip ${interests.includes(item) ? 'selected' : ''}`} key={item} onClick={() => toggleSelection(interests, setInterests, item)}>{item}</button>)}</div></div><div><b>What feels like a strength?</b><div className="preference-options">{strengthOptions.map((item) => <button type="button" aria-pressed={strengths.includes(item)} className={`preference-chip ${strengths.includes(item) ? 'selected' : ''}`} key={item} onClick={() => toggleSelection(strengths, setStrengths, item)}>{item}</button>)}</div></div><label className="field-label">Your preferred work style<select value={workStyle} onChange={(event) => setWorkStyle(event.target.value)}><option>A mix of focused and collaborative time</option><option>Mostly independent and focused</option><option>Working closely with a team</option><option>Hands-on and active</option><option>Still figuring it out</option></select></label></div>
      <div className="guidance-suggestions"><div className="guidance-suggestion-heading"><div><span className="eyebrow">POSSIBILITIES TO EXPLORE</span><h3>Some directions that could fit</h3></div><span>{suggestedCareers.length} suggestions</span></div>{suggestedCareers.length ? <div className="guidance-suggestion-grid">{suggestedCareers.map((career) => <Link className="guidance-suggestion-card" to={`/careers/${career.slug}`} key={career.slug}><PhotoImage src={career.image} alt={`${career.title} workplace`} /><span className="career-category">{career.category} · {career.match} demo match</span><b>{career.title}</b><span className="guidance-suggestion-skills">{career.skills.join(' · ')}</span><Icon name="arrow" size={16} /></Link>)}</div> : <p className="guidance-no-suggestions">Choose at least one interest to see careers you could explore.</p>}</div>
    </section>
    <div className="expert-heading"><div><span className="eyebrow">PEOPLE WHO’VE BEEN THERE</span><h2>Find a guide who gets it.</h2></div><span className="availability-note"><span className="online-indicator" /> Sessions available this week</span></div>
    <div className="expert-grid">{experts.map((expert) => <article className="expert-card" key={expert.name}><div className={`expert-avatar ${expert.color}`}>{expert.initials}<span className="expert-online" /></div><span className="expert-availability"><span className="online-indicator" /> Available</span><h3>{expert.name}</h3><p className="expert-role">{expert.role}</p><div className="expert-focus"><Icon name="spark" size={15} /> {expert.focus}</div><p className="expert-bio">{expert.bio}</p><div className="expert-card-footer"><span><Icon name="clock" size={15} /> 30 min · Online</span><button className="button button-primary" onClick={() => openBooking(expert)}>Book a chat <Icon name="arrow" size={15} /></button></div></article>)}</div>
    <div className="guidance-footnote"><Icon name="lock" size={16} /><span>Your conversations are private and student-centred. This demo doesn’t send real booking requests.</span></div>
    {selectedExpert && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedExpert(null)}><section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onClick={(event) => event.stopPropagation()}><button className="modal-close icon-button" aria-label="Close booking dialog" onClick={() => setSelectedExpert(null)}><Icon name="close" /></button>{confirmed ? <div className="confirmation-content"><span className="confirmation-check"><Icon name="check" size={28} /></span><span className="eyebrow">YOU MADE A LITTLE SPACE FOR YOURSELF</span><h2>It’s a date, {selectedExpert.name.split(' ')[0]}!</h2><p>Your demo session is booked for <b>{selectedTime}</b>. You can come back anytime and change direction.</p><button className="button button-primary" onClick={() => { setSelectedExpert(null); setSelectedTime(''); }}>Sounds good <Icon name="arrow" size={16} /></button></div> : <form onSubmit={confirmBooking}><div className={`expert-avatar ${selectedExpert.color}`}>{selectedExpert.initials}</div><span className="eyebrow">A CONVERSATION WITH</span><h2 id="booking-title">{selectedExpert.name}</h2><p className="booking-expert-bio">{selectedExpert.bio}</p><div className="field-label"><span>Choose a time that works</span><div className="booking-times">{selectedExpert.times.map((time) => <button type="button" className={`time-slot ${selectedTime === time ? 'time-selected' : ''}`} key={time} onClick={() => setSelectedTime(time)}><Icon name="calendar" size={15} />{time}</button>)}</div></div><label className="field-label">What would you like to talk about? <span className="optional-label">Optional</span><textarea rows="3" placeholder="Career ideas, study options, or just figuring out where to begin…" /></label><button className="button button-primary button-full" type="submit" disabled={!selectedTime}>Confirm this session <Icon name="arrow" size={16} /></button></form>}</section></div>}
  </div>;
}
