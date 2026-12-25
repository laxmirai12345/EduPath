import { useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';

const suggestions = ['What careers fit someone who loves art and technology?', 'How do I choose a college major?', 'What skills should I learn this year?'];

function respond(text) {
  const question = text.toLowerCase();
  if (question.includes('major') || question.includes('college') || question.includes('study')) return 'Choosing a major doesn’t have to mean choosing your whole future. Start with subjects you enjoy, look at the skills they build, and explore a few careers where those skills are useful. You could also try a short course or talk with someone in the field before deciding.';
  if (question.includes('art') || question.includes('design') || question.includes('creative')) return 'It sounds like creative problem-solving is important to you. You might enjoy UX/UI design, product design, animation, or digital marketing. Try a small project—like redesigning a page you use every day—and notice which parts energise you most.';
  if (question.includes('skill') || question.includes('learn')) return 'A great skill to build is one you can practise in a real project. Communication, critical thinking, and digital fluency are useful across many careers. Pick one that feels relevant to your interests, take a short course, and make something small to put what you learn into practice.';
  if (question.includes('developer') || question.includes('coding') || question.includes('technology')) return 'Technology careers include far more than coding. Software development, product design, data analysis, and cybersecurity all mix different strengths. Try our career simulator to get a feel for one role, then explore beginner projects and see what you enjoy doing.';
  return 'That’s a thoughtful question to explore. A useful place to begin is with what you enjoy, what you’re naturally curious about, and what kind of problems you like solving. We can look at careers, learning options, or practical next steps together—what part feels most important right now?';
}

export default function Assistant() {
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Hi Alex! I’m your EduPath guide. Think of me as a friendly place to talk through the big questions, the small ones, and everything in between. What’s on your mind?' }]);
  const [input, setInput] = useState('');
  const [activeTopic, setActiveTopic] = useState('Career ideas');
  const [history, setHistory] = useState(['Career possibilities for creative students', 'Picking a college major', 'Building a learning plan']);
  const bottomRef = useRef(null);

  function send(text = input) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [...current, { role: 'user', text: trimmed }, { role: 'assistant', text: respond(trimmed) }]);
    setHistory((current) => [trimmed.length > 38 ? `${trimmed.slice(0, 38)}…` : trimmed, ...current.slice(0, 3)]);
    setInput('');
    window.setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  }

  return <div className="page-container assistant-page"><PageHeading eyebrow="A FRIENDLY PLACE TO THINK OUT LOUD" title="Let’s figure it out together." description="A curious question is a good place to start. Ask about careers, learning, or what to try next." />
    <div className="assistant-layout"><aside className="assistant-sidebar"><div className="assistant-persona"><div className="assistant-avatar"><Icon name="spark" size={23} /></div><div><b>Your EduPath guide</b><small>Here whenever you need a thought partner</small></div><span className="online-indicator" /></div><div className="chat-section-title"><span>YOUR GUIDANCE</span></div>{['Career ideas', 'Education choices', 'Skills & learning'].map((topic) => <button key={topic} className={`topic-button ${activeTopic === topic ? 'topic-active' : ''}`} onClick={() => setActiveTopic(topic)}><Icon name={topic === 'Career ideas' ? 'compass' : topic === 'Education choices' ? 'book' : 'chart'} size={17} />{topic}</button>)}<div className="chat-section-title history-title"><span>RECENT CHATS</span><button title="Start a new chat" onClick={() => setMessages([{ role: 'assistant', text: 'A fresh start. What would you like to explore today?' }])}><Icon name="plus" size={16} /></button></div>{history.map((item, index) => <button className="history-item" key={`${item}-${index}`} onClick={() => setMessages([{ role: 'assistant', text: `Welcome back to this topic: “${item}”. What would you like to explore next?` }])}>{item}</button>)}<div className="ai-note"><Icon name="lock" size={16} /><p>Your thoughts stay yours. This guide is here to support—not decide for—you.</p></div></aside>
      <section className="chat-panel"><div className="chat-panel-head"><div className="chat-status"><span className="assistant-avatar small-assistant"><Icon name="spark" size={17} /></span><span><b>EduPath guide</b><small><span className="online-indicator" /> Here to help you think it through</small></span></div><span className="chat-topic-pill">{activeTopic}</span></div><div className="chat-messages">{messages.map((message, index) => <div key={`${message.role}-${index}`} className={`chat-message ${message.role === 'user' ? 'user-message' : ''}`}>{message.role === 'assistant' && <span className="message-avatar"><Icon name="spark" size={15} /></span>}<div className="message-bubble"><p>{message.text}</p>{message.role === 'assistant' && index === 0 && <small>EduPath guide · Just now</small>}</div></div>)}{messages.length === 1 && <div className="suggested-prompts"><span>A FEW PLACES TO BEGIN</span>{suggestions.map((suggestion) => <button key={suggestion} onClick={() => send(suggestion)}>{suggestion} <Icon name="arrow" size={15} /></button>)}</div>}<div ref={bottomRef} /></div><form className="chat-composer" onSubmit={(event) => { event.preventDefault(); send(); }}><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything you’re wondering about…" aria-label="Your message" /><button className="send-button" type="submit" disabled={!input.trim()} aria-label="Send message"><Icon name="arrow" size={19} /></button></form><div className="chat-disclaimer">Your EduPath guide uses sample responses in this demo. For personalised advice, talk with a counsellor.</div></section></div>
  </div>;
}
