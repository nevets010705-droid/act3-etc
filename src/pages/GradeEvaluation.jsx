import { useState } from "react";

function GradeEvaluation() {

  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const [remark, setRemark] = useState("");


  function evaluate() {

    if (name === "" || score === "") {
      setRemark("Please enter student name and score.");
    } else if (score < 0 || score > 100) {
      setRemark("Invalid score.");
    } else if (score >= 90) {
      setRemark("Excellent");
    } else if (score >= 85) {
      setRemark("Very Good");
    } else if (score >= 80) {
      setRemark("Good");
    } else if (score >= 75) {
      setRemark("Passed");
    } else {
     setRemark("Failed");

    }

  }


  function clear() {

    setName("");
    setScore("");
    setRemark("");

  }


  return (

    <div className="max-w-xl mx-auto px-6 py-12">

      <div className="text-center mb-8">

        <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mx-auto mb-4">
          2
        </div>

        <h1 className="text-3xl font-bold text-slate-800">
          Student Grade Evaluation
        </h1>

      </div>


      <div className="bg-white border rounded-xl p-6">

        <label className="block font-semibold text-slate-700 mb-2">
          Student Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter student name"
          className="w-full border rounded-lg p-3 mb-4"
        />


        <label className="block font-semibold text-slate-700 mb-2">
          Score
        </label>

        <input
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="Enter score"
          className="w-full border rounded-lg p-3 mb-5"
        />


        <div className="flex gap-3">

          <button
            onClick={evaluate}
            className="w-1/2 bg-purple-600 text-white py-3 rounded-lg"
          >
            Evaluate
          </button>

          <button
            onClick={clear}
            className="w-1/2 bg-slate-200 text-slate-700 py-3 rounded-lg"
          >
            Clear
          </button>

        </div>


        {remark !== "" && (

          <div className="mt-6 bg-purple-50 border rounded-lg p-5">

            <h2 className="font-bold text-slate-800 mb-3">
              Result
            </h2>

            <p className="text-slate-700">
              Student: {name}
            </p>

            <p className="text-slate-700">
              Score: {score}
            </p>

            <p className="text-slate-700">
              Remarks: {remark}
            </p>

          </div>

        )}

      </div>

    </div>

  );
}

export default GradeEvaluation;