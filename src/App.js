import React, { useState } from "react";
import Home from "./components/Home";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("home");
  const [score, setScore] = useState(0);

  const questions = [
    { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4" },
    { question: "Capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], answer: "Delhi" },
    { question: "React is a ___?", options: ["Library", "Framework", "Language", "Database"], answer: "Library" },
    { question: "Which language runs in a web browser?", options: ["Java", "C", "Python", "JavaScript"], answer: "JavaScript" },
    { question: "HTML stands for?", options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Machine Language", "None"], answer: "Hyper Text Markup Language" },
    { question: "CSS is used for?", options: ["Structure", "Behavior", "Style", "Database"], answer: "Style" },
    { question: "Which company developed React?", options: ["Google", "Facebook", "Microsoft", "Apple"], answer: "Facebook" },
    { question: "JavaScript is ___ typed language?", options: ["Strongly", "Weakly", "Both", "None"], answer: "Weakly" },
    { question: "Which tag is used for line break in HTML?", options: ["<break>", "<br>", "<lb>", "<hr>"], answer: "<br>" },
    { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets", "Computer Style Sheet"], answer: "Cascading Style Sheets" },
  ];
  

  return (
    <div className="app-container">
      {screen === "home" && <Home onStart={() => setScreen("quiz")} />}
      {screen === "quiz" && (
        <Quiz
          questions={questions}
          onFinish={(finalScore) => {
            setScore(finalScore);
            setScreen("result");
          }}
        />
      )}
      {screen === "result" && (
        <Result
          score={score}
          total={questions.length}
          onRestart={() => setScreen("home")}
        />
      )}
    </div>
  );
}

export default App;
