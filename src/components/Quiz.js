import React, { useState } from "react";

export default function Quiz({ questions, onFinish }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");

  const handleNext = () => {
    if (selected === questions[current].answer) setScore(score + 1);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected("");
    } else {
      onFinish(selected === questions[current].answer ? score + 1 : score);
    }
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="card">
      <div className="progress-bar">
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>
      <h2 className="question">Question {current + 1}</h2>
      <p className="question-text">{questions[current].question}</p>

      <div className="options">
        {questions[current].options.map((opt) => (
          <button
            key={opt}
            className={`option-btn ${selected === opt ? "selected" : ""}`}
            onClick={() => setSelected(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <button className="btn next-btn" onClick={handleNext}>
        {current + 1 === questions.length ? "Finish" : "Next"}
      </button>
    </div>
  );
}
