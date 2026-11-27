import { useState } from 'react';

const API = import.meta.env.VITE_API_URL || '';
const emptyForm = { name: '', email: '', subject: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus({ state: 'sending', text: 'Sending your message…' });
    try {
      const response = await fetch(`${API}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not send the message.');
      setForm(emptyForm);
      setStatus({ state: 'ok', text: 'Message sent. Thank you for reaching out!' });
    } catch (error) {
      setStatus({
        state: 'error',
        text: error.message === 'Failed to fetch' ? 'The server is unavailable. Please try again later or email me directly.' : error.message
      });
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <label htmlFor="contact-name">Your name
        <input id="contact-name" name="name" autoComplete="name" placeholder="Name" value={form.name} onChange={onChange} required maxLength={100} />
      </label>
      <label htmlFor="contact-email">Email address
        <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={onChange} required maxLength={160} />
      </label>
      <label htmlFor="contact-subject">Subject
        <input id="contact-subject" name="subject" placeholder="What would you like to discuss?" value={form.subject} onChange={onChange} required maxLength={160} />
      </label>
      <label htmlFor="contact-message">Message
        <textarea id="contact-message" name="message" rows="4" placeholder="Write your message…" value={form.message} onChange={onChange} required maxLength={2000} />
      </label>
      <button className="form-submit" type="submit" disabled={status.state === 'sending'}>
        {status.state === 'sending' ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
      </button>
      {status.text && <p className={`status ${status.state}`} role="status">{status.text}</p>}
    </form>
  );
}
