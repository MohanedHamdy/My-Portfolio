export default function ResultsModal({
  ref,
  targetTime,
  remainingTime,
  onReset,
}) {
  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.floor((1 - remainingTime / (targetTime * 1000)) * 100);
  return (
    <dialog ref={ref} className="result-modal">
      {userLost && <h2>You Lost!</h2>}
      {!userLost && <h2>Your Score is:{score}</h2>}
      <p>
        The Target Time Was <strong>{targetTime} seconds.</strong>
      </p>
      <p>
        You Stopped The timer with
        <strong> {formattedRemainingTime} Seconds left!</strong>
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>
  );
}
