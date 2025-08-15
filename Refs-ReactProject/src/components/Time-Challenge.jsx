import ResultsModal from "./resultsModal";
import { useState, useRef } from "react";

export default function TimerChallenge({ title, targetTime }) {
  const timer = useRef();
  const dialog = useRef();
  const [timeRemianing, settimeRemaining] = useState(targetTime * 1000);
  const timeisActive = timeRemianing > 0 && timeRemianing < targetTime * 1000;

  if (timeRemianing <= 0) {
    clearInterval(timer.current);
    settimeRemaining(targetTime * 1000);
    dialog.current.showModal();
  }
  function handleReset() {
    settimeRemaining(targetTime * 1000);
  }

  function handleStart() {
    timer.current = setInterval(() => {
      settimeRemaining((preTimeRemaining) => preTimeRemaining - 10, 10);
    });
  }

  function handleStop() {
    clearInterval(timer.current);
    dialog.current.showModal();
  }

  return (
    <>
      <ResultsModal
        ref={dialog}
        targetTime={targetTime}
        remainingTime={timeRemianing}
        onReset={handleReset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timeisActive ? handleStop : handleStart}>
            {timeisActive ? "Stop" : "Start"} Challenge
          </button>
        </p>
        <p className={timeisActive ? "active" : undefined}>
          {timeisActive ? "Time Is Running" : "Time inactive"}
        </p>
      </section>
    </>
  );
}
