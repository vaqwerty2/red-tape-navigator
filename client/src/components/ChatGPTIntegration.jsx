import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ChatGPTIntegration.css';

const ChatGPTIntegration = () => {
  const navigate = useNavigate();
  const handleAskQuestion = () => navigate('/ask-question');

  return (
    <div className="chatgpt-integration">
      <h2>Need Assistance?</h2>
      <p>Get real-time help with your development issues from Chat GPT.</p>
      <button onClick={handleAskQuestion}>Ask a Question</button>
    </div>
  );
};

export default ChatGPTIntegration;
