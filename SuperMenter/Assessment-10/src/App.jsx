import { useState } from 'react';
import './App.css';

function App() {
  const [mood, setMood] = useState(null);

  const moods = [
    { name: 'Happy', emoji: '😊', color: '#ffb703', message: "That's wonderful! Keep shining!" },
    { name: 'Sad', emoji: '😢', color: '#8ecae6', message: "It's okay to feel sad sometimes. Tomorrow is a new day." },
    { name: 'Excited', emoji: '🤩', color: '#fb8500', message: "Woohoo! Channel that energy into something great!" },
    { name: 'Angry', emoji: '😠', color: '#e63946', message: "Take a deep breath. Let it out slowly." },
    { name: 'Calm', emoji: '😌', color: '#90be6d', message: "Peace and tranquility. Enjoy the moment." },
  ];

  const currentMood = moods.find(m => m.name === mood);

  return (
    <div className={`app-container ${mood ? mood.toLowerCase() : ''}`}>
      <div className="glass-panel">
        <h1>Mood Tracker</h1>
        <p className="subtitle">How are you feeling today?</p>
        
        <div className="mood-buttons">
          {moods.map((m) => (
            <button
              key={m.name}
              className={`mood-button ${mood === m.name ? 'active' : ''}`}
              onClick={() => setMood(m.name)}
              title={m.name}
            >
              <span className="emoji">{m.emoji}</span>
              <span className="mood-name">{m.name}</span>
            </button>
          ))}
        </div>

        {currentMood && (
          <div className="mood-response animate-in">
            <h2>You are feeling {currentMood.name} {currentMood.emoji}</h2>
            <p className="message">{currentMood.message}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
