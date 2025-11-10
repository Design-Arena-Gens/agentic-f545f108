'use client';

import { useState } from 'react';

export default function Home() {
  const [predictions, setPredictions] = useState([]);
  const [currentPrediction, setCurrentPrediction] = useState({
    person: 'Latak',
    prediction: '',
    confidence: 50
  });

  const people = ['Latak', 'Marcel Schachter', 'Noah'];

  const predictionCategories = [
    'What will they do next?',
    'What are they thinking?',
    'What will they say?',
    'What decision will they make?',
    'What\'s their next move?'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentPrediction.prediction.trim()) {
      setPredictions([
        ...predictions,
        {
          ...currentPrediction,
          id: Date.now(),
          timestamp: new Date().toLocaleString(),
          resolved: false
        }
      ]);
      setCurrentPrediction({
        person: currentPrediction.person,
        prediction: '',
        confidence: 50
      });
    }
  };

  const toggleResolved = (id) => {
    setPredictions(predictions.map(p =>
      p.id === id ? { ...p, resolved: !p.resolved } : p
    ));
  };

  const deletePrediction = (id) => {
    setPredictions(predictions.filter(p => p.id !== id));
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        <h1 style={{
          color: 'white',
          textAlign: 'center',
          fontSize: '3rem',
          marginBottom: '0.5rem',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
        }}>
          🔮 Prediction Game
        </h1>
        <p style={{
          color: 'rgba(255,255,255,0.9)',
          textAlign: 'center',
          fontSize: '1.2rem',
          marginBottom: '2rem'
        }}>
          Latak • Marcel Schachter • Noah
        </p>

        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ marginTop: 0, color: '#333' }}>Make a Prediction</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#555' }}>
                Who are you predicting about?
              </label>
              <select
                value={currentPrediction.person}
                onChange={(e) => setCurrentPrediction({ ...currentPrediction, person: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  fontSize: '1rem',
                  borderRadius: '8px',
                  border: '2px solid #e0e0e0',
                  background: 'white'
                }}
              >
                {people.map(person => (
                  <option key={person} value={person}>{person}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#555' }}>
                Your Prediction
              </label>
              <textarea
                value={currentPrediction.prediction}
                onChange={(e) => setCurrentPrediction({ ...currentPrediction, prediction: e.target.value })}
                placeholder="What do you predict will happen?"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  fontSize: '1rem',
                  borderRadius: '8px',
                  border: '2px solid #e0e0e0',
                  minHeight: '100px',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#555' }}>
                Confidence: {currentPrediction.confidence}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={currentPrediction.confidence}
                onChange={(e) => setCurrentPrediction({ ...currentPrediction, confidence: parseInt(e.target.value) })}
                style={{ width: '100%' }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                color: 'white',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              Submit Prediction
            </button>
          </form>
        </div>

        {predictions.length > 0 && (
          <div>
            <h2 style={{ color: 'white', marginBottom: '1rem' }}>
              All Predictions ({predictions.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {predictions.map(pred => (
                <div
                  key={pred.id}
                  style={{
                    background: pred.resolved ? '#d4edda' : 'white',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    border: pred.resolved ? '3px solid #28a745' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <div>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        background: '#667eea',
                        color: 'white',
                        borderRadius: '20px',
                        fontSize: '0.9rem',
                        fontWeight: 'bold',
                        marginRight: '0.5rem'
                      }}>
                        {pred.person}
                      </span>
                      <span style={{ color: '#888', fontSize: '0.85rem' }}>
                        {pred.timestamp}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => toggleResolved(pred.id)}
                        style={{
                          padding: '0.5rem 1rem',
                          background: pred.resolved ? '#ffc107' : '#28a745',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: 'bold'
                        }}
                      >
                        {pred.resolved ? 'Unresolve' : 'Resolve'}
                      </button>
                      <button
                        onClick={() => deletePrediction(pred.id)}
                        style={{
                          padding: '0.5rem 1rem',
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: 'bold'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p style={{ fontSize: '1.1rem', margin: '0 0 1rem 0', color: '#333' }}>
                    {pred.prediction}
                  </p>
                  <div style={{
                    background: '#f0f0f0',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    position: 'relative',
                    height: '24px'
                  }}>
                    <div style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: `${pred.confidence}%`,
                      background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '0.85rem',
                      fontWeight: 'bold'
                    }}>
                      {pred.confidence}% confident
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
