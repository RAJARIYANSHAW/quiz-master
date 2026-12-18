
import { useEffect, useState } from "react";
import "./App.css";

const quizData = {
  General: [
    {
      question: "What is the capital of India?",
      options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
      answer: "New Delhi",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Venus", "Mars", "Jupiter"],
      answer: "Mars",
    },
    {
      question: "How many days are there in a week?",
      options: ["5", "6", "7", "8"],
      answer: "7",
    },
    {
      question: "Which is the largest ocean?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      answer: "Pacific",
    },
    {
      question: "Which animal is known as the King of the Jungle?",
      options: ["Tiger", "Lion", "Elephant", "Leopard"],
      answer: "Lion",
    },
  ],

  Technology: [
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Utility",
        "Control Processing User",
      ],
      answer: "Central Processing Unit",
    },
    {
      question: "Which language is used for web development?",
      options: ["HTML", "All of these", "Python", "JavaScript"],
      answer: "All of these",
    },
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      question: "Which company developed Windows?",
      options: ["Apple", "Google", "Microsoft", "IBM"],
      answer: "Microsoft",
    },
    {
      question: "What is the full form of RAM?",
      options: [
        "Read Access Memory",
        "Random Access Memory",
        "Run Access Memory",
        "Rapid Action Memory",
      ],
      answer: "Random Access Memory",
    },
  ],

  Science: [
    {
      question: "What is the chemical formula of water?",
      options: ["CO2", "O2", "H2O", "NaCl"],
      answer: "H2O",
    },
    {
      question: "Which gas do humans need to breathe?",
      options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"],
      answer: "Oxygen",
    },
    {
      question: "How many bones are there in an adult human body?",
      options: ["206", "210", "201", "250"],
      answer: "206",
    },
    {
      question: "Which is the closest star to Earth?",
      options: ["Sirius", "Sun", "Polaris", "Vega"],
      answer: "Sun",
    },
    {
      question: "What is the boiling point of water at sea level?",
      options: ["50°C", "80°C", "100°C", "120°C"],
      answer: "100°C",
    },
  ],
};

function App() {
  const [category, setCategory] = useState("");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(15);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState(
    Number(localStorage.getItem("quizBestScore")) || 0
  );

  const questions = quizData[category] || [];
  const question = questions[current];

  const score = questions.reduce((total, q, index) => {
    return total + (answers[index] === q.answer ? 1 : 0);
  }, 0);

  function startQuiz(selectedCategory) {
    setCategory(selectedCategory);
    setCurrent(0);
    setAnswers({});
    setTimeLeft(15);
    setFinished(false);
  }

  function selectAnswer(option) {
    setAnswers((prev) => ({
      ...prev,
      [current]: option,
    }));
  }

  function nextQuestion() {
    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
      setTimeLeft(15);
    } else {
      setFinished(true);
    }
  }

  function previousQuestion() {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
      setTimeLeft(15);
    }
  }

  function restartQuiz() {
    setCategory("");
    setCurrent(0);
    setAnswers({});
    setTimeLeft(15);
    setFinished(false);
  }

  useEffect(() => {
    if (!category || finished) return;

    if (timeLeft === 0) {
      nextQuestion();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [category, finished, timeLeft, current]);

  useEffect(() => {
    if (finished) {
      const previousBest = Number(
        localStorage.getItem("quizBestScore")
      ) || 0;

      if (score > previousBest) {
        localStorage.setItem("quizBestScore", score);
        setBestScore(score);
      }
    }
  }, [finished]);

  if (!category) {
    return (
      <div className="app">
        <nav className="navbar">
          <h2>Quiz<span>Master</span></h2>
          <span className="nav-label">Online Quiz Platform</span>
        </nav>

        <main className="home">
          <div className="hero">
            <span className="tag">WELCOME TO QUIZ MASTER</span>
            <h1>Test Your Knowledge.<br />
              <span>Challenge Yourself.</span>
            </h1>
            <p>
              Choose your favorite category and start testing
              your knowledge with exciting questions.
            </p>
          </div>

          <h2 className="section-title">Choose a Category</h2>

          <div className="categories">
            {Object.keys(quizData).map((item, index) => (
              <div className="category-card" key={item}>
                <div className="category-icon">
                  {["🌍", "💻", "🔬"][index]}
                </div>
                <h3>{item}</h3>
                <p>5 Questions</p>
                <button onClick={() => startQuiz(item)}>
                  Start Quiz →
                </button>
              </div>
            ))}
          </div>

          <div className="best-score">
            🏆 Your Best Score: {bestScore}
          </div>
        </main>

        <footer>© 2026 Quiz Master. All rights reserved.</footer>
      </div>
    );
  }

  if (finished) {
    const percentage = Math.round(
      (score / questions.length) * 100
    );

    return (
      <div className="app">
        <nav className="navbar">
          <h2>Quiz<span>Master</span></h2>
        </nav>

        <main className="result-card">
          <div className="trophy">🏆</div>
          <h1>Quiz Completed!</h1>
          <p>Great effort! Here is your result.</p>

          <div className="score-circle">
            <strong>{percentage}%</strong>
            <span>Your Score</span>
          </div>

          <h2>{score} / {questions.length}</h2>
          <p>Correct Answers</p>

          <div className="result-details">
            <div>
              <strong>{score}</strong>
              <span>Correct</span>
            </div>
            <div>
              <strong>{questions.length - score}</strong>
              <span>Wrong / Skipped</span>
            </div>
          </div>

          <button className="primary-btn" onClick={restartQuiz}>
            Back to Home
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Quiz<span>Master</span></h2>
        <button className="exit-btn" onClick={restartQuiz}>
          Exit Quiz
        </button>
      </nav>

      <main className="quiz-container">
        <div className="quiz-top">
          <span>{category} Quiz</span>
          <span className={timeLeft <= 5 ? "timer danger" : "timer"}>
            ⏱ {timeLeft}s
          </span>
        </div>

        <div className="progress-info">
          <span>Question {current + 1} of {questions.length}</span>
          <span>{Math.round(((current + 1) / questions.length) * 100)}%</span>
        </div>

        <div className="progress-bar">
          <div
            style={{
              width: `${((current + 1) / questions.length) * 100}%`,
            }}
          />
        </div>

        <div className="question-card">
          <h2>{question.question}</h2>
          <p className="instruction">Select the correct answer</p>

          <div className="options">
            {question.options.map((option, index) => (
              <button
                key={option}
                className={
                  answers[current] === option
                    ? "option selected"
                    : "option"
                }
                onClick={() => selectAnswer(option)}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {option}
              </button>
            ))}
          </div>

          <div className="quiz-navigation">
            <button
              className="previous-btn"
              onClick={previousQuestion}
              disabled={current === 0}
            >
              ← Previous
            </button>

            <button className="primary-btn" onClick={nextQuestion}>
              {current === questions.length - 1
                ? "Finish Quiz"
                : "Next Question →"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
