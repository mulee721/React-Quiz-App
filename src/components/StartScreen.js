import React from 'react';
import { quizData } from '../data/quizData';  // Add this import
import './StartScreen.css';

const StartScreen = ({ onStart, quizTitle }) => {
  return (
    <div className="start-screen">
      <h1>{quizTitle}</h1>
      <p>Test your knowledge with {quizData.questions.length} questions!</p> {/* Now quizData is defined */}
      <button onClick={onStart} className="start-btn">
        Start Quiz
      </button>
    </div>
  );
};

export default StartScreen;