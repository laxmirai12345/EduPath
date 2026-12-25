import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';

const activities = {
  'Software Developer': {
    icon: '</>',
    tint: 'blue',
    questions: [
      { prompt: 'The sign-up validation does not run. Which change fixes the typo in this short code snippet?', code: 'if (password.lenght >= 8) {\\n  createAccount();\\n}', options: [{ text: 'Change “lenght” to “length”', points: 2 }, { text: 'Change “password” to “button”', points: 0 }, { text: 'Remove the condition and create every account immediately', points: 0 }] },
      { prompt: 'You found an error in the browser console. What would help your teammate most?', options: [{ text: 'Share the error, browser details, and steps to reproduce', points: 2 }, { text: 'Send only a screenshot of the button', points: 1 }, { text: 'Make a change without telling anyone', points: 0 }] },
      { prompt: 'A fix is ready. How should you check it?', options: [{ text: 'Test the original issue and nearby sign-up flows', points: 2 }, { text: 'Assume the fix works because the code changed', points: 0 }, { text: 'Ask a teammate to test without explaining what changed', points: 1 }] },
    ],
  },
  'Graphic Designer': {
    icon: '✳',
    tint: 'lilac',
    questions: [
      { prompt: 'A garden open day is for families and neighbours. Which colour direction feels welcoming and easy to read?', options: [{ text: 'Warm greens with a high-contrast dark heading and clear details', points: 2 }, { text: 'Pale green text on a white background', points: 0 }, { text: 'Many bright colours with no contrast between text and background', points: 0 }] },
      { prompt: 'Which layout will help busy visitors find the event details quickly?', options: [{ text: 'A clear headline, a welcoming photo, and date and place grouped together', points: 2 }, { text: 'Small event details spread around the edges', points: 0 }, { text: 'Decorative graphics taking up most of the page', points: 0 }] },
      { prompt: 'Before sharing the flyer widely, what would you do?', options: [{ text: 'Ask a few people from the audience for feedback', points: 2 }, { text: 'Assume your first draft will work for everyone', points: 0 }, { text: 'Add more decoration without checking the message', points: 1 }] },
    ],
  },
  'Digital Marketer': {
    icon: '↗',
    tint: 'peach',
    questions: [
      { prompt: 'A neighbourhood shop has a small budget to launch reusable bottles. What is a useful first step?', options: [{ text: 'Identify likely local customers and choose one low-cost channel they use', points: 2 }, { text: 'Spend the entire budget on a broad national campaign', points: 0 }, { text: 'Post the same generic message on every platform', points: 0 }] },
      { prompt: 'Which message is most likely to connect with an audience?', options: [{ text: 'A clear benefit that addresses a real customer need', points: 2 }, { text: 'A list of technical details without context', points: 1 }, { text: 'A generic claim with no supporting information', points: 0 }] },
      { prompt: 'How would you learn whether the campaign is working?', options: [{ text: 'Track relevant outcomes and test a small variation', points: 2 }, { text: 'Count likes only, regardless of the goal', points: 1 }, { text: 'Keep running it without reviewing results', points: 0 }] },
    ],
  },
};

function feedbackFor(score) {
  if (score >= 85) return { title: 'Strong professional instincts', text: 'You considered the audience, gathered useful information, and chose thoughtful next steps. Keep practising that curiosity.' };
  if (score >= 55) return { title: 'A thoughtful start', text: 'You spotted some useful approaches. Try thinking about who is affected, what evidence would help, and how you would learn from the result.' };
  return { title: 'Every practice round teaches you something', text: 'There is no pass or fail here. Revisit the scenarios and consider testing assumptions, getting feedback, and taking one small next step.' };
}

export default function Simulator() {
  const [profession, setProfession] = useState('Software Developer');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const activity = activities[profession];
  const answeredCount = Object.keys(answers).length;
  const totalPoints = activity.questions.reduce((total, question, index) => total + (question.options[answers[index]]?.points || 0), 0);
  const score = Math.round(totalPoints / (activity.questions.length * 2) * 100);
  const feedback = feedbackFor(score);

  function chooseActivity(name) {
    setProfession(name);
    setAnswers({});
    setSubmitted(false);
  }

  function chooseAnswer(questionIndex, answerIndex) {
    setAnswers((current) => ({ ...current, [questionIndex]: answerIndex }));
    setSubmitted(false);
  }

  return <div className="page-container simulator-page"><PageHeading eyebrow="A LOW-STAKES WAY TO TRY" title="Step into the work." description="Choose a career activity, make a few decisions, and see what your approach reveals. No grades, just useful practice." />
    <div className="simulator-layout"><aside className="simulator-sidebar"><div className="simulator-side-head"><span className="eyebrow">CHOOSE A CAREER</span><span className="task-count">03 ACTIVITIES</span></div>{Object.keys(activities).map((name) => <button key={name} className={`profession-option ${profession === name ? 'selected' : ''}`} onClick={() => chooseActivity(name)}><span className={`career-symbol ${activities[name].tint}`}>{activities[name].icon}</span><span><b>{name}</b><small>3 quick decisions</small></span><Icon name="arrow" size={16} /></button>)}<div className="simulator-tip"><Icon name="spark" size={18} /><p>Real work is about how you think, learn, and respond—not having every answer.</p></div></aside>
      <section className="simulator-challenge"><div className="challenge-topline"><span className="challenge-type"><Icon name="play" size={15} /> CAREER ACTIVITY</span><span><Icon name="clock" size={15} /> About 5 minutes</span></div><div className="challenge-title"><div className={`career-symbol ${activity.tint}`}>{activity.icon}</div><div><span className="eyebrow">A TASTE OF THE WORK</span><h2>{profession}</h2></div></div><div className="sim-progress-label"><span>Your activity</span><b>{answeredCount} of {activity.questions.length} answered</b></div><div className="progress-track"><span style={{ width: `${answeredCount / activity.questions.length * 100}%` }} /></div>
        <div className="sim-question-list">{activity.questions.map((question, questionIndex) => <fieldset className="sim-question" key={`${profession}-${questionIndex}`}><legend><span>{String(questionIndex + 1).padStart(2, '0')}</span>{question.prompt}</legend>{question.code && <pre className="sim-code-sample"><code>{question.code}</code></pre>}<div className="sim-answer-options">{question.options.map((option, answerIndex) => <label className={`sim-answer-option ${answers[questionIndex] === answerIndex ? 'answer-selected' : ''}`} key={option.text}><input type="radio" name={`question-${questionIndex}`} checked={answers[questionIndex] === answerIndex} onChange={() => chooseAnswer(questionIndex, answerIndex)} /><span>{option.text}</span>{answers[questionIndex] === answerIndex && <Icon name="check" size={16} />}</label>)}</div></fieldset>)}</div>
        <div className="simulator-submit-row"><span>Choose an answer for each question to see your feedback.</span><button className="button button-primary" type="button" disabled={answeredCount !== activity.questions.length} onClick={() => setSubmitted(true)}>See my feedback <Icon name="arrow" size={16} /></button></div>
        {submitted && <div className="sim-result" aria-live="polite"><div className="result-score"><strong>{score}</strong><small>out of 100</small></div><div><span className="eyebrow">YOUR REFLECTION</span><h3>{feedback.title}</h3><p>{feedback.text}</p></div></div>}
        <div className="simulator-disclaimer"><Icon name="spark" size={16} /><span>This is a sample learning activity, not a test of your ability or a hiring assessment. Answers are not sent to a server.</span></div>
      </section></div>
  </div>;
}
