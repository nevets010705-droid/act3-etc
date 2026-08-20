import { useState } from "react";

function PasswordChecker() {

  const [password, setPassword] = useState("");

  const [result, setResult] = useState("");
  const [message, setMessage] = useState("");


  function checkPassword() {

    if (password === "") {
      setResult("Please enter a password.");
    } else if (password.length < 6) {
      setResult("Weak Password");
      setMessage("Status: Weak - Create a stronger password.");
    } else if (password.length <= 9) {
      setResult("Medium Password");
      setMessage("Status: Weak - Create a stronger password.");
    } else {
      setResult("Strong Password");
      setMessage("Status: Strong - You can use this password.");
    }

  }


  function clear() {

    setPassword("");
    setResult("");

  }


  return (

    <div className="max-w-xl mx-auto px-6 py-12">

      <div className="text-center mb-8">

        <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mx-auto mb-4">
          3
        </div>

        <h1 className="text-3xl font-bold text-slate-800">
          Password Strength Checker
        </h1>

      </div>


      <div className="bg-white border rounded-xl p-6">

        <label className="block font-semibold text-slate-700 mb-2">
          Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="w-full border rounded-lg p-3 mb-5"
        />


        <div className="flex gap-3">

          <button
            onClick={checkPassword}
            className="w-1/2 bg-purple-600 text-white py-3 rounded-lg"
          >
            Check Password
          </button>

          <button
            onClick={clear}
            className="w-1/2 bg-slate-200 text-slate-700 py-3 rounded-lg"
          >
            Clear
          </button>

        </div>


        

          <div className="mt-6 bg-purple-50 border rounded-lg p-5">

            <h2 className="font-bold text-slate-800 mb-3">
              Password Status
            </h2>

            <p className="text-slate-700">
              {result}
            </p>

            <p className="text-slate-700">
              {message}
            </p>



          </div>

      

      </div>

    </div>

  );
}

export default PasswordChecker;