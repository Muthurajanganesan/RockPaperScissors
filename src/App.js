import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [roundsPlayed, setRoundsPlayed] = useState(0);

  const [leaderboard, setLeaderboard] = useState([]);

  const choices = ['rock', 'paper', 'scissors'];

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/leaderboard');
      const data = await response.json();
      setLeaderboard(data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  const saveScore = async () => {
    try {
      await fetch('http://localhost:5000/api/score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          player_score: playerScore,
          computer_score: computerScore,
          rounds_played: roundsPlayed,
          result: playerScore > computerScore ? 'Win' : playerScore < computerScore ? 'Loss' : 'Draw'
        }),
      });
      alert('Score Saved!');
      fetchLeaderboard();
    } catch (error) {
      console.error('Error saving score:', error);
      alert('Failed to save score');
    }
  };

  const getComputerChoice = () => {
    return choices[Math.floor(Math.random() * 3)];
  };

  const determineWinner = (player, computer) => {
    if (player === computer) return 'draw';
    if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      return 'win';
    }
    return 'lose';
  };

  const handlePlay = (choice) => {
    const computer = getComputerChoice();
    const outcome = determineWinner(choice, computer);

    setPlayerChoice(choice);
    setComputerChoice(computer);
    setResult(outcome);
    setRoundsPlayed(roundsPlayed + 1);

    if (outcome === 'win') {
      setPlayerScore(playerScore + 1);
    } else if (outcome === 'lose') {
      setComputerScore(computerScore + 1);
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    setPlayerScore(0);
    setComputerScore(0);
    setRoundsPlayed(0);
  };

  const getIcon = (choice) => {
    switch (choice) {
      case 'rock':
        return '✊';
      case 'paper':
        return '✋';
      case 'scissors':
        return '✌️';
      default:
        return '?';
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Rock Paper Scissors</h1>

        <div className="scoreboard">
          <div className="score-item">
            <div className="score-label">Player</div>
            <div className="score-value">{playerScore}</div>
          </div>
          <div className="score-item">
            <div className="score-label">Rounds</div>
            <div className="score-value">{roundsPlayed}</div>
          </div>
          <div className="score-item">
            <div className="score-label">Computer</div>
            <div className="score-value">{computerScore}</div>
          </div>
        </div>

        <div className="game-section">
          <div className="choices-container">
            <button
              className="choice-btn rock"
              onClick={() => handlePlay('rock')}
              aria-label="Choose Rock"
            >
              <span className="icon">✊</span>
              <span className="label">Rock</span>
            </button>
            <button
              className="choice-btn paper"
              onClick={() => handlePlay('paper')}
              aria-label="Choose Paper"
            >
              <span className="icon">✋</span>
              <span className="label">Paper</span>
            </button>
            <button
              className="choice-btn scissors"
              onClick={() => handlePlay('scissors')}
              aria-label="Choose Scissors"
            >
              <span className="icon">✌️</span>
              <span className="label">Scissors</span>
            </button>
          </div>

          {result && (
            <div className="result-container">
              <div className="choices-display">
                <div className="choice-box player">
                  <div className="choice-title">You</div>
                  <div className="choice-icon">{getIcon(playerChoice)}</div>
                  <div className="choice-text">{playerChoice}</div>
                </div>
                <div className="vs">VS</div>
                <div className="choice-box computer">
                  <div className="choice-title">Computer</div>
                  <div className="choice-icon">{getIcon(computerChoice)}</div>
                  <div className="choice-text">{computerChoice}</div>
                </div>
              </div>

              <div className={`result-message ${result}`}>
                {result === 'win' && '🎉 You Win!'}
                {result === 'lose' && '😢 You Lose!'}
                {result === 'draw' && '🤝 Draw!'}
              </div>

              <button className="play-again-btn" onClick={() => handlePlay(playerChoice === choices[0] ? choices[1] : choices[0])}>
                Play Again
              </button>
            </div>
          )}

          {!result && (
            <div className="instruction">
              <p>Choose your move to start the game!</p>
            </div>
          )}
        </div>

        <div className="controls">
          <button className="reset-btn" onClick={resetGame}>
            Reset Game
          </button>
          <button className="save-btn" onClick={saveScore} style={{ marginLeft: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '10px 20px', fontSize: '1rem', cursor: 'pointer', borderRadius: '5px' }}>
            Save Score
          </button>
        </div>

        <div className="leaderboard-section" style={{ marginTop: '30px', width: '100%' }}>
          <h2>Leaderboard</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ backgroundColor: '#333', color: 'white' }}>
                <th style={{ padding: '10px' }}>Date</th>
                <th style={{ padding: '10px' }}>Player</th>
                <th style={{ padding: '10px' }}>Computer</th>
                <th style={{ padding: '10px' }}>Result</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry) => (
                <tr key={entry.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{new Date(entry.played_at).toLocaleDateString()}</td>
                  <td style={{ padding: '10px' }}>{entry.player_score}</td>
                  <td style={{ padding: '10px' }}>{entry.computer_score}</td>
                  <td style={{ padding: '10px' }}>{entry.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;
