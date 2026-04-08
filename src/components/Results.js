import React from 'react';

const Results = ({ score, totalQuestions, onRestart }) => {
  return (
    <div>
      <h1>Results Component</h1>
      <p>Score: {score}/{totalQuestions}</p>
      <button onClick={onRestart}>Try Again</button>
    </div>
  );
};

export default Results;