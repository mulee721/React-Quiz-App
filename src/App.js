import React, { useState } from 'react';
import { quizData } from './data/quizData.js';
import StartScreen from './components/StartScreen.js';
import Question from './components/Question.js';
import Results from './components/Results.js';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'results'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleStart = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const handleAnswer = (selectedOptionIndex) => {
    // Check if answer is correct
    const currentQuestion = quizData.questions[currentQuestionIndex];
    if (selectedOptionIndex === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    // Move to next question or show results
    if (currentQuestionIndex + 1 < quizData.questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setGameState('results');
    }
  };

  const handleRestart = () => {
    setGameState('start');
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  // Render different screens based on game state
  const renderScreen = () => {
    switch (gameState) {
      case 'start':
        return (
          <StartScreen 
            onStart={handleStart} 
            quizTitle={quizData.title}
          />
        );
      
      case 'playing':
        return (
          <Question 
            question={quizData.questions[currentQuestionIndex]}
            currentQuestion={currentQuestionIndex}
            totalQuestions={quizData.questions.length}
            onAnswer={handleAnswer}
          />
        );
      
      case 'results':
        return (
          <Results 
            score={score}
            totalQuestions={quizData.questions.length}
            onRestart={handleRestart}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Quiz App</h1>
      </header>
      <main className="app-main">
        {renderScreen()}
      </main>
    </div>
  );
}
export default App;