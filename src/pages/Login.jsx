import { useState } from "react";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const [loggedIn, setLoggedIn] = useState(false);


  function login() {

    if (username === "" || password === "") {

      setMessage("Please enter username and password.");

    } else if (username === "Admin01" && password === "123456789") {

      setMessage("Login successful!");

      setLoggedIn(true);

    } else {

      setMessage("Invalid username or password.");

    }

  }


  function logout() {

    setUsername("");
    setPassword("");
    setMessage("");

    setLoggedIn(false);

  }


  return (

    <div className="max-w-xl mx-auto px-6 py-12">

      <div className="text-center mb-8">

        <div className="bg-purple-100 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold mx-auto mb-4">
          1
        </div>

        <h1 className="text-3xl font-bold text-slate-800">
          Login Authentication
        </h1>

        <p className="text-slate-600 mt-2">
          Username:Admin01 <br/> Password:123456789
        </p>

      </div>


      <div className="bg-white border rounded-xl p-6">


        

          <div>

            <label className="block font-semibold text-slate-700 mb-2">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="w-full border rounded-lg p-3 mb-4"
            />


            <label className="block font-semibold text-slate-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full border rounded-lg p-3 mb-4"
            />


            <button
              onClick={login}
              className="w-full bg-purple-600 text-white py-3 rounded-lg"
            >
              Login
            </button>

              <p className="mt-4 text-center text-slate-700">
                {message}
              </p>

            

          </div>


        {loggedIn && (

          <div className="text-center">

            <h2 className="text-2xl font-bold text-slate-800">
              Welcome, {username}!
            </h2>

            <p className="text-green-600 mt-2 mb-5">
              Login successful!
            </p>

            <button
              onClick={logout}
              className="bg-red-500 text-white px-6 py-3 rounded-lg"
            >
              Logout
            </button>

          </div>

        )}

      </div>

    </div>

  );
}

export default Login;