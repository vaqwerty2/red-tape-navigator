import React from 'react'
import ChatGPTIntegration from './components/ChatGPTIntegration'

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: 16 }}>
      <h1>The Red Tape Navigator</h1>
      <p>Cut through overlapping rules across local, state and federal levels.</p>
      <ChatGPTIntegration />
    </div>
  )
}
