import { useState } from "react";

function ElectricityBill() {

  const [name, setName] = useState("");
  const [consumption, setConsumption] = useState("");

  const [bill, setBill] = useState("");
  const [rate, setRate] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");


  function calculate() {

    if (name === "" || consumption === "") {
      setMessage("Please enter all fields.");
    } else if (consumption < 0) {
      setMessage("Invalid consumption.");
    } else if (consumption <= 100) {
      setRate(10);
      setBill(consumption * 10);
      setMessage("");


      if (consumption * 10 >= 5000) {
        setStatus("High Electricity Usage");
        setMessage("");
      } else {
        setStatus("Normal Electricity Usage");
        setMessage("");
      }
    } else if (consumption <= 200) {
      setRate(12);
      setBill(consumption * 12);
      setMessage("");

      if (consumption * 12 >= 5000) {
        setStatus("High Electricity Usage");
        setMessage("");
      } else {
        setStatus("Normal Electricity Usage");
        setMessage("");
      }
    } else if (consumption <= 300) {
      setRate(15);
      setBill(consumption * 15);
      setMessage("");
      if (consumption * 15 >= 5000) {
        setStatus("High Electricity Usage");
        setMessage("");
      } else {
        setStatus("Normal Electricity Usage");
        setMessage("");
      }
    } else {
      setRate(18);
      setBill(consumption * 18);
      setMessage("");
      if (consumption * 18 >= 5000) {
        setStatus("High Electricity Usage");
        setMessage("");
      } else {
        setStatus("Normal Electricity Usage");
        setMessage("");
      }

    }

  }


  function clear() {

    setName("");
    setConsumption("");
    setBill("");
    setRate("");
    setStatus("");
    setMessage("");

  }


  return (

    <div className="max-w-xl mx-auto px-6 py-12">

      <div className="text-center mb-8">

        <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mx-auto mb-4">
          4
        </div>

        <h1 className="text-3xl font-bold text-slate-800">
          Electricity Bill Calculator
        </h1>


      </div>


      <div className="bg-white border rounded-xl p-6">

        <label className="block font-semibold text-slate-700 mb-2">
          Customer Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter customer name"
          className="w-full border rounded-lg p-3 mb-4"
        />


        <label className="block font-semibold text-slate-700 mb-2">
          Consumption (kWh)
        </label>

        <input
          type="number"
          value={consumption}
          onChange={(e) => setConsumption(e.target.value)}
          placeholder="Enter kWh"
          className="w-full border rounded-lg p-3 mb-5"
        />


        <div className="flex gap-3">

          <button
            onClick={calculate}
            className="w-1/2 bg-purple-600 text-white py-3 rounded-lg"
          >
            Calculate Bill
          </button>

          <button
            onClick={clear}
            className="w-1/2 bg-slate-200 text-slate-700 py-3 rounded-lg"
          >
            Clear
          </button>

        </div>


        
         {message !== "" && (

          <div className="mt-6 bg-purple-50 border rounded-lg p-5">
            <p>{message}</p>
          </div>
          )}



        {bill !== "" && (
          <div className="mt-6 bg-purple-50 border rounded-lg p-5">

            <h2 className="font-bold text-slate-800 mb-3">
              Bill Result
            </h2>

            <p className="text-slate-700">
              Customer: {name}
            </p>

            <p className="text-slate-700">
              Consumption: {consumption} kWh
            </p>

            <p className="text-slate-700">
              Rate Applied: ₱{rate} per kWh
            </p>

            <p className="text-slate-700">
              Total Bill: ₱{bill}
            </p>

            <p className="text-slate-700">
              Usage Status: {status}
            </p>
            
          </div>

        )}

      </div>

    </div>

  );
}

export default ElectricityBill;