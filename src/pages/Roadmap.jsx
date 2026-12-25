import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';

const initialTasks = [
  { id: 1, title: 'Map your strengths and interests', detail: 'A quick reflection to spot what makes you tick', type: 'Reflection', duration: '10 min', done: true },
  { id: 2, title: 'Explore the world of UX design', detail: 'Meet the roles, tools, and questions designers work with', type: 'Explore', duration: '20 min', done: true },
  { id: 3, title: 'Learn the basics of Figma', detail: 'Create your first simple interface prototype', type: 'Course', duration: '45 min', done: false },
  { id: 4, title: 'Try a design challenge', detail: 'Put your new perspective into practice', type: 'Practice', duration: '15 min', done: false },
  { id: 5, title: 'Ask a designer about their day', detail: 'Learn what the work is really like from an expert', type: 'Conversation', duration: '30 min', done: false },
];

function readTasks() {
  try {
    const saved = localStorage.getItem('edupath-roadmap-tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  } catch (error) {
    console.error('Unable to read roadmap progress.', error);
    return initialTasks;
  }
}

export default function Roadmap() {
  const [goal, setGoal] = useState(localStorage.getItem('edupath-roadmap-goal') || 'UX / UI Designer');
  const [tasks, setTasks] = useState(readTasks);
  const [showAssessment, setShowAssessment] = useState(false);
  const doneCount = tasks.filter((task) => task.done).length;
  const percentage = Math.round(doneCount / tasks.length * 100);

  useEffect(() => {
    localStorage.setItem('edupath-roadmap-tasks', JSON.stringify(tasks));
    localStorage.setItem('edupath-roadmap-goal', goal);
  }, [tasks, goal]);

  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  return <div className="page-container roadmap-page"><PageHeading eyebrow="A PLAN THAT MOVES WITH YOU" title="Your next steps, made clearer." description="Not a rigid checklist. Just a few helpful stepping stones, in a direction that feels right for now." action={<button className="button button-outline" onClick={() => setShowAssessment(!showAssessment)}><Icon name="chart" size={17} /> Skill check-in</button>} />
    {showAssessment && <div className="assessment-banner"><div className="assessment-icon"><Icon name="spark" size={20} /></div><div><b>A gentle check-in on your design toolkit</b><p>So far, you’ve explored problem framing and are building your prototyping confidence.</p></div><div className="skill-bars"><span>Research <b>70%</b><i><em style={{ width: '70%' }} /></i></span><span>Prototyping <b>35%</b><i><em style={{ width: '35%' }} /></i></span></div></div>}
    <section className="roadmap-hero"><div className="roadmap-hero-copy"><span className="eyebrow eyebrow-light">YOUR CURRENT DIRECTION</span><h2>Exploring a future<br />in <span>{goal}</span></h2><p>Keep following what sparks your curiosity. You can change direction whenever you like.</p><label htmlFor="goal-select">I’m curious about <select id="goal-select" value={goal} onChange={(e) => setGoal(e.target.value)}><option>UX / UI Designer</option><option>Software Developer</option><option>Graphic Designer</option><option>Digital Marketer</option><option>Data Analyst</option><option>Still exploring</option></select></label></div><div className="roadmap-progress-circle"><div><strong>{percentage}%</strong><small>of your plan</small></div></div><span className="roadmap-orbit orbit-a" /><span className="roadmap-orbit orbit-b" /></section>
    <div className="roadmap-lower"><section className="roadmap-tasks"><div className="dash-card-title"><div><span className="eyebrow">YOUR LEARNING PATH</span><h3>One step at a time</h3></div><span className="task-progress-label">{doneCount} of {tasks.length} done</span></div><div className="roadmap-task-list">{tasks.map((task, index) => <button key={task.id} className={`roadmap-task ${task.done ? 'task-complete' : ''}`} onClick={() => toggleTask(task.id)}><span className="roadmap-step-marker">{task.done ? <Icon name="check" size={16} /> : String(index + 1).padStart(2, '0')}</span><span className="roadmap-task-content"><b>{task.title}</b><small>{task.detail}</small><span className="task-meta"><i>{task.type}</i><i><Icon name="clock" size={13} /> {task.duration}</i></span></span><span className={`task-checkbox ${task.done ? 'checked' : ''}`}>{task.done && <Icon name="check" size={14} />}</span></button>)}</div></section><aside className="roadmap-aside"><div className="roadmap-skill-card"><div className="side-card-heading"><span className="side-icon"><Icon name="chart" size={18} /></span><h3>Skills you’re growing</h3></div><p>Every experience adds something to your toolkit.</p><div className="skill-row"><span>Design thinking</span><b>70%</b><i><em style={{ width: '70%' }} /></i></div><div className="skill-row"><span>Visual communication</span><b>52%</b><i><em style={{ width: '52%' }} /></i></div><div className="skill-row"><span>Prototyping</span><b>35%</b><i><em style={{ width: '35%' }} /></i></div></div><div className="roadmap-resource-card"><span className="eyebrow">A GOOD NEXT CLICK</span><h3>Make something small.</h3><p>Get a feel for design by working through a real-world mini challenge.</p><Link to="/simulator" className="button button-primary button-full">Try a challenge <Icon name="arrow" size={16} /></Link></div></aside></div>
  </div>;
}
