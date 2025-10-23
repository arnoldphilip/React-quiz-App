import React from "react";

export default function Result({ score, total, onRestart }) {
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="card">
      <h1 className="title">🎉 Quiz Completed!</h1>
      <p className="score">
        You scored <span>{score}</span> / {total}
      </p>
      <p className="subtitle">Your accuracy: {percentage}% 🎯</p>
      <button className="btn" onClick={onRestart}>Try Again</button>
    </div>
  );
}
