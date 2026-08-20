import { useState } from "react";

import Login from "./pages/Login";
import GradeEvaluation from "./pages/GradeEvaluation";
import PasswordChecker from "./pages/PasswordChecker";
import ElectricityBill from "./pages/ElectricityBill";
import AttendanceChecker from "./pages/AttendanceChecker";

function App() {

  const [page, setPage] = useState("home");


  return (

    <div className="min-h-screen bg-slate-100">

      {/* NAVBAR */}

      <nav className="sticky top-0 bg-white border-b">

        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <div className="bg-purple-600 text-white w-9 h-9 rounded-lg flex items-center justify-center font-bold">
                R
              </div>

              <h1 className="font-bold text-slate-800">
                React Activity Portal
              </h1>

            </div>


            <div className="flex gap-2">

              <button
                onClick={() => setPage("home")}
                className={
                  page === "home"
                    ? "bg-purple-600 text-white px-4 py-2 rounded-lg"
                    : "text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100"
                }
              >
                Home
              </button>


              <button
                onClick={() => setPage("activity1")}
                className={
                  page === "activity1"
                    ? "bg-purple-600 text-white px-4 py-2 rounded-lg"
                    : "text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100"
                }
              >
                Activity 1
              </button>


              <button
                onClick={() => setPage("activity2")}
                className={
                  page === "activity2"
                    ? "bg-purple-600 text-white px-4 py-2 rounded-lg"
                    : "text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100"
                }
              >
                Activity 2
              </button>


              <button
                onClick={() => setPage("activity3")}
                className={
                  page === "activity3"
                    ? "bg-purple-600 text-white px-4 py-2 rounded-lg"
                    : "text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100"
                }
              >
                Activity 3
              </button>


              <button
                onClick={() => setPage("activity4")}
                className={
                  page === "activity4"
                    ? "bg-purple-600 text-white px-4 py-2 rounded-lg"
                    : "text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100"
                }
              >
                Activity 4
              </button>


              <button
                onClick={() => setPage("activity5")}
                className={
                  page === "activity5"
                    ? "bg-purple-600 text-white px-4 py-2 rounded-lg"
                    : "text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100"
                }
              >
                Activity 5
              </button>

            </div>

          </div>

        </div>

      </nav>


      {/* HOME PAGE */}

      {page === "home" && (

        <div className="max-w-6xl mx-auto px-6 py-16">

          <div className="text-center mb-12">

            <h1 className="text-4xl font-bold text-slate-800 mb-4">
              React Activity Portal
            </h1>

            <p className="text-slate-600 max-w-2xl mx-auto">
              Five interactive React activities demonstrating state,
              events, conditional logic, validation, and calculations.
            </p>

          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">


            {/* ACTIVITY 1 */}

            <div className="bg-white border rounded-xl p-6">

              <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mb-4">
                1
              </div>

              <h2 className="font-bold text-slate-800 mb-2">
                Login Authentication
              </h2>

              <p className="text-slate-600 text-sm mb-6">
                Validate a username and password and show a logged-in state.
              </p>

              <button
                onClick={() => setPage("activity1")}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
              >
                Open Activity
              </button>

            </div>


            {/* ACTIVITY 2 */}

            <div className="bg-white border rounded-xl p-6">

              <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mb-4">
                2
              </div>

              <h2 className="font-bold text-slate-800 mb-2">
                Student Grade Evaluation
              </h2>

              <p className="text-slate-600 text-sm mb-6">
                Enter a student's score and get the appropriate remark.
              </p>

              <button
                onClick={() => setPage("activity2")}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
              >
                Open Activity
              </button>

            </div>


            {/* ACTIVITY 3 */}

            <div className="bg-white border rounded-xl p-6">

              <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mb-4">
                3
              </div>

              <h2 className="font-bold text-slate-800 mb-2">
                Password Strength Checker
              </h2>

              <p className="text-slate-600 text-sm mb-6">
                Check a password and determine whether it is weak,
                medium, or strong.
              </p>

              <button
                onClick={() => setPage("activity3")}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
              >
                Open Activity
              </button>

            </div>


            {/* ACTIVITY 4 */}

            <div className="bg-white border rounded-xl p-6">

              <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mb-4">
                4
              </div>

              <h2 className="font-bold text-slate-800 mb-2">
                Electricity Bill Calculator
              </h2>

              <p className="text-slate-600 text-sm mb-6">
                Calculate an electricity bill based on kWh consumption.
              </p>

              <button
                onClick={() => setPage("activity4")}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
              >
                Open Activity
              </button>

            </div>


            {/* ACTIVITY 5 */}

            <div className="bg-white border rounded-xl p-6">

              <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mb-4">
                5
              </div>

              <h2 className="font-bold text-slate-800 mb-2">
                Employee Attendance Checker
              </h2>

              <p className="text-slate-600 text-sm mb-6">
                Check an employee's time-in and determine their status.
              </p>

              <button
                onClick={() => setPage("activity5")}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
              >
                Open Activity
              </button>

            </div>

          </div>

        </div>

      )}



      {page === "activity1" && <Login />}

      {page === "activity2" && <GradeEvaluation />}

      {page === "activity3" && <PasswordChecker />}

      {page === "activity4" && <ElectricityBill />}

      {page === "activity5" && <AttendanceChecker />}


    </div>

  );
}

export default App;