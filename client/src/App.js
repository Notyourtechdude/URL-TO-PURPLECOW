import React, { useState } from 'react';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [html, setHtml] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('handleSubmit called');
    const response = await fetch('/api/purplecow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });
    const data = await response.text();
    setHtml(data);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>URL-TO-PURPLECOW</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL"
          />
          <button type="submit">Submit</button>
        </form>
        {html && (
          <iframe
            srcDoc={html}
            title="output"
            sandbox="allow-scripts"
            width="100%"
            height="500px"
          />
        )}
      </header>
    </div>
  );
}

export default App;
