import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { start, stop, reset, tick } from "./features/stopwatch/stopwatchSlice";
import "./App.css";

function formatTime(totalSeconds) {
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
}

function App() {
  const { seconds, running } = useSelector((state) => state.stopwatch);
  const dispatch = useDispatch();

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        dispatch(tick());                                                                             
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running, dispatch]);

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Stopwatch</h1>

        <div className="time">{formatTime(seconds)}</div>

        <div className="buttons">
          <button className="start" onClick={() => dispatch(start())}>
            Start
          </button>
          <button className="stop" onClick={() => dispatch(stop())}>
            Stop
          </button>
          <button className="reset" onClick={() => dispatch(reset())}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;