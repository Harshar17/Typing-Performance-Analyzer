import React, { useEffect, useState } from "react";
import Timer from "../Timer/Timer";
import Data from "../../../Data/Data";
import "./Typetest.css";
import Navbar from "../../Navbar/Navbar";
import Result from "../../Result/Result";

const Typetest = () => {
  const [typed, settype] = useState("");

  const [index, setIndex] = useState(Math.floor(Math.random() * Data.length));
  function givetext(e) {
    settype(e.target.value);
  }

  const [timeleft, setTimeLeft] = useState(60);
  const [showResult, setShowResult] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [restartKey, setRestartKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 1) {
          clearInterval(interval);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [restartKey]);

  function submitTest() {
    let correctCount = 0;
    let wrongCount = 0;

    const original = Data[index].text;

    const limit = Math.min(typed.length, original.length);

    for (let i = 0; i < limit; i++) {
      if (typed[i] === original[i]) {
        correctCount++;
      } else {
        wrongCount++;
      }
    }
    const acc =
      typed.length === 0 ? 0 : Math.round((correctCount / typed.length) * 100);

    setCorrect(correctCount);
    setWrong(wrongCount);
    setAccuracy(acc);

    const timeUsed = 60 - timeleft;

    const minutes = timeUsed / 60;

    const words = typed.length / 5;

    const speed = minutes > 0 ? Math.round(words / minutes) : 0;

    setWpm(speed);

    if (submitted) return;

    setSubmitted(true);

    setShowResult(true);
  }

  useEffect(() => {
    if (timeleft === 0) {
      submitTest();
    }
  }, [timeleft]);

  function restartTest() {
    settype("");

    setTimeLeft(60);

    setCorrect(0);

    setWrong(0);

    setAccuracy(0);

    setWpm(0);

    setShowResult(false);

    setSubmitted(false);

    setIndex(Math.floor(Math.random() * Data.length));

    setRestartKey((prev) => prev + 1);
  }

  return (
    <div className="text-container">
      <div className="navbar">
        <Navbar timeleft={timeleft} />
      </div>

      <div className="totype">
        <h2 id="type">⌨️ Text-To-Type</h2>
        <h3>{Data[index].text}</h3>
      </div>

      <div className="typing">
        <textarea
          type="text"
          value={typed}
          placeholder="Type Here..."
          id="typeplace"
          onChange={(e) => {
            givetext(e);
          }}
        />
      </div>

      <div className="typed">
        <h2 id="typed">🧾 Text-Typed</h2>
        <h3 id="text-typed">{typed}</h3>
      </div>

      <div className="submit-btn">
        <button onClick={submitTest}>Submit</button>
      </div>

      {showResult && (
        <Result
          correct={correct}
          wrong={wrong}
          acc={accuracy}
          wpm={wpm}
          restart={restartTest}
        />
      )}
    </div>
  );
};

export default Typetest;
