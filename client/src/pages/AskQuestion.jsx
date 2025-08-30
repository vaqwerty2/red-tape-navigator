import React, { useState } from 'react';
import axios from 'axios';

export default function AskQuestion() {
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function send() {
    if (!question.trim()) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const { data } = await axios.post('/api/chat', { question, chatHistory });
      const assistantMessage = data.message ?? '';
      setChatHistory(prev => [...prev, { role: 'user', content: question }, { role: 'assistant', content: assistantMessage }]);
      setAnswer(assistantMessage);
      setQuestion('');
    } catch (err) {
      setErrorMsg(err?.response?.data || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: 16 }}>
      <h2>Ask a Question</h2>
      <textarea
        value={question}
        onChange={e => setQuestion(e.target.value)}
        placeholder="Describe your issue or ask about regulations…"
        rows={6}
        style={{ width: '100%', padding: 12, marginBottom: 12 }}
      />
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={send} disabled={loading}>{loading ? 'Asking…' : 'Ask'}</button>
        <button onClick={() => { setChatHistory([]); setAnswer(''); }}>Clear</button>
      </div>
      {errorMsg && <p style={{ color: 'red', marginTop: 12 }}>{errorMsg}</p>}
      {answer && (
        <div style={{ marginTop: 24 }}>
          <h3>Assistant</h3>
          <div style={{ whiteSpace: 'pre-wrap' }}>{answer}</div>
        </div>
      )}
    </div>
  );
}
