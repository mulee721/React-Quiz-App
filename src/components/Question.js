import React from 'react';
import './Question.css';

const Question = ({ question, currentQuestion, totalQuestions, onAnswer }) => {
  return (
    <div className="question-container">
      <div className="progress">
        Question {currentQuestion + 1} of {totalQuestions}
      </div>
      
      <h2 className="question-text">{question.question}</h2>
      
      <div className="options-grid">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            className="option-btn"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;