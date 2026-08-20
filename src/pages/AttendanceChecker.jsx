import { useState } from "react";

function AttendanceChecker() {
  const [name, setName] = useState("");
  const [timeIn, setTimeIn] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);

  
  function formatTime(value) {
    const hour = Math.floor(Number(value));      
    const minute = (Number(value) - hour) * 60;  

    let displayHour = hour;
    let period = "AM";

    if (hour === 0) {
      displayHour = 12;                 
    } else if (hour === 12) {
      period = "PM";                    
    } else if (hour === 24) {
      displayHour = 12;
      period = "PM";
    } else if (hour > 12) {
      displayHour = hour - 12;          
      period = "PM";
    }


    let displayMinute = String(Math.round(minute));
    if (displayMinute.length === 1) {
      displayMinute = "0" + displayMinute;
    }

    return displayHour + ":" + displayMinute + " " + period;
  }

  function checkAttendance() {
    
    if (name === "" || timeIn === "") {
      setError("Please enter all fields.");
      setShowResult(false);
      return;
    }

    const t = Number(timeIn);

    
    if (isNaN(t) || t < 0 || t > 24) {
      setError("Please enter a valid time from 0 to 24.");
      setShowResult(false);
      return;
    }

    
    if (t <= 7) {
      setStatus("On Time");
      setMessage("Status: On Time - Good job!");
    } else if (t <= 8) {
      setStatus("Late");
      setMessage("Status: Late - Please be on time tomorrow.");
    } else {
      setStatus("Very Late");
      setMessage("Status: Very Late - Report to your supervisor.");
    }

    setError("");
    setShowResult(true);
  }

  function reset() {
    setName("");
    setTimeIn("");
    setStatus("");
    setMessage("");
    setError("");
    setShowResult(false);
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mx-auto mb-4">
          5
        </div>
        <h1 className="text-3xl font-bold text-slate-800">
          Employee Attendance Checker
        </h1>
        <p className="text-slate-600 mt-2">
          Check an employee's time-in.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-6">
        <label className="block font-semibold text-slate-700 mb-2">
          Employee Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter employee name"
          className="w-full border rounded-lg p-3 mb-4"
        />

        <label className="block font-semibold text-slate-700 mb-2">
          Time In
        </label>
        <input
          type="number"
          step="0.5"
          min="0"
          max="24"
          value={timeIn}
          onChange={(e) => setTimeIn(e.target.value)}
          placeholder="e.g. 8.5 = 8:30 AM"
          className="w-full border rounded-lg p-3 mb-1"
        />
        <p className="text-xs text-slate-500 mb-5">
          Use whole or half hours only — e.g. 7, 7.5, 8, 8.5
        </p>

        <div className="flex gap-3">
          <button
            onClick={checkAttendance}
            className="w-1/2 bg-purple-600 text-white py-3 rounded-lg"
          >
            Check Attendance
          </button>
          <button
            onClick={reset}
            className="w-1/2 bg-slate-200 text-slate-700 py-3 rounded-lg"
          >
            Reset
          </button>
        </div>

        
        {error !== "" && (
          <p className="mt-4 text-red-500 font-medium">{error}</p>
        )}

       
        {showResult && (
          <div className="mt-6 bg-purple-50 border rounded-lg p-5">
            <h2 className="font-bold text-slate-800 mb-3">
              Attendance Result
            </h2>
            <p className="text-slate-700">Employee: {name}</p>
            <p className="text-slate-700">Time In: {formatTime(timeIn)}</p>
            <p className="text-slate-700">Attendance Status: {status}</p>

            {status === "On Time" && (
              <p className="text-green-600 mt-2">{message}</p>
            )}
            {status === "Late" && (
              <p className="text-orange-500 mt-2">{message}</p>
            )}
            {status === "Very Late" && (
              <p className="text-red-500 mt-2">{message}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AttendanceChecker;