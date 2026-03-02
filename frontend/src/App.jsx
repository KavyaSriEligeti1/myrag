import React, { useState } from 'react';

// Icons (using simple SVGs for this example)
const IconBrand = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>;
const IconNewChat = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>;
const IconHistory = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const IconFolder = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>;
const IconUpload = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>;
const IconSettings = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>;
const IconAnalytics = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>;
const IconSearch = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconDocs = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>;
const IconSend = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="brand-section">
        <div className="brand-icon"><IconBrand /></div>
        <div className="brand-text">
          <h1>RAG Interface</h1>
          <p>Retrieval-Augmented Generation</p>
        </div>
      </div>

      <button className="new-chat-btn" onClick={() => window.location.reload()}>
        <IconNewChat />
        <span>New Chat</span>
      </button>

      <div className="nav-menu">
        <div className="nav-item"><IconHistory /><span>Chat History</span></div>
        <div className="nav-item active"><IconFolder /><span>Knowledge Base</span></div>
        <div className="nav-item"><IconUpload /><span>Upload Documents</span></div>
        <div className="nav-item" style={{ marginTop: '16px' }}><IconSettings /><span>Settings</span></div>
        <div className="nav-item"><IconAnalytics /><span>Analytics</span></div>
      </div>

      <div className="system-status">
        <div className="status-indicator"></div>
        <div className="status-text">
          <h4>System Status</h4>
          <p>Online</p>
        </div>
      </div>
    </div>
  );
}

function ContextPanel({ stats, onUpload }) {
  return (
    <div className="context-panel">
      <div className="panel-card">
        <div className="panel-header">
          <span className="panel-icon"><IconFolder /></span>
          <h3>Knowledge Base</h3>
        </div>
        <div className="stat-row">
          <span className="stat-label"><IconDocs /> Documents</span>
          <span className="stat-value">{stats.documents || 0}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Embeddings</span>
          <span className="stat-value stat-ready">{stats.embeddings_status || 'Ready'}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Last Updated</span>
          <span className="stat-value">{stats.last_updated || 'Never'}</span>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <span className="panel-icon"><IconAnalytics /></span>
          <h3>Conversation Stats</h3>
        </div>
        <div className="stat-row">
          <span className="stat-label">Tokens Used</span>
          <span className="stat-value">{stats.tokens || 0}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Sources Found</span>
          <span className="stat-value">{stats.sources || 0}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Response Time</span>
          <span className="stat-value">{stats.time || '0.0s'}</span>
        </div>
      </div>

      <label className="upload-docs-btn">
        <IconUpload /> Upload Documents
        <input type="file" style={{ display: 'none' }} onChange={onUpload} />
      </label>
    </div>
  );
}

function MainChat({ messages, onSendMessage, isLoading }) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="main-chat">
      <div className="top-bar">
        <div className="search-bar">
          <IconSearch />
          <input type="text" placeholder="Search your documents..." />
        </div>
        <div className="top-actions">
          <button className="doc-btn"><IconDocs /> Docs</button>
          <div className="avatar">A</div>
        </div>
      </div>

      <div className="chat-content">
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <h2 className="welcome-title">Ask your question</h2>
            <p className="welcome-subtitle">Powered by Retrieval-Augmented Generation</p>
          </div>
        ) : null}

        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role === 'user' ? 'user-message' : 'ai-message'}`}>
            <div className={`message-avatar ${msg.role === 'user' ? 'user-avatar' : 'ai-avatar'}`}>
              {msg.role === 'user' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              ) : <IconBrand />}
            </div>
            <div className="message-body">
              <div className="message-header">{msg.role === 'user' ? 'You' : 'RAG Assistant'}</div>
              <div className="message-bubble" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\n/g, '<br/>') }}>
              </div>

              {msg.sources && msg.sources.length > 0 && (
                <div className="retrieved-docs">
                  <div className="docs-header">
                    <span><IconDocs /> Retrieved Documents</span>
                  </div>
                  {msg.sources.map((src, i) => (
                    <div key={i} className="doc-item">
                      <span className="doc-icon"><IconDocs /></span>
                      <span>{src}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message ai-message">
            <div className="message-avatar ai-avatar">
              <IconBrand />
            </div>
            <div className="message-body">
              <div className="message-header">RAG Assistant</div>
              <div className="message-bubble">Thinking...</div>
            </div>
          </div>
        )}
      </div>

      <div className="input-area">
        <div className="input-box">
          <IconSearch />
          <input
            type="text"
            placeholder="Ask a question or enter a prompt..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isLoading}
          />
          <button className="send-btn" onClick={handleSend} disabled={isLoading}><IconSend /></button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    documents: 0,
    embeddings_status: 'Not Ready',
    last_updated: 'Never',
    tokens: 0,
    sources: 0,
    time: '0.0s'
  });

  React.useEffect(() => {
    fetch('http://localhost:8000/api/stats')
      .then(res => res.json())
      .then(data => setStats(prev => ({ ...prev, ...data })))
      .catch(console.error);
  }, []);

  const handleSendMessage = async (text) => {
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      const data = await response.json();

      setMessages(prev => [...prev, {
        role: 'agent',
        content: data.response,
        sources: data.sources
      }]);

      setStats(prev => ({
        ...prev,
        tokens: (prev.tokens || 0) + (data.tokens || 0),
        sources: data.sources ? data.sources.length : 0,
        time: data.time
      }));
    } catch (e) {
      setMessages(prev => [...prev, { role: 'agent', content: 'Connection error' }]);
    }
    setLoading(false);
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      await fetch('http://localhost:8000/api/upload', {
        method: 'POST',
        body: formData
      });
      alert('File uploaded successfully!');
      // Refresh stats
      fetch('http://localhost:8000/api/stats')
        .then(res => res.json())
        .then(data => setStats(prev => ({ ...prev, ...data })));
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <MainChat messages={messages} onSendMessage={handleSendMessage} isLoading={loading} />
      <ContextPanel stats={stats} onUpload={handleUpload} />
    </div>
  );
}

export default App;
