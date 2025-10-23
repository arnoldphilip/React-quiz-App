import React from "react";

export default function Home({ onStart }) {
  return (
    <div className="card">
      <h1 className="title">🎯 Ultimate Quiz Challenge</h1>
      <p className="subtitle">
        Test your knowledge and see how much you score!
      </p>
      <button className="btn" onClick={onStart}>Start Quiz</button>
    </div>
  );
}
