import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import React, { useState } from "react";
import { Helmet } from "react-helmet";
import auth from "../FireBase/FireBase";

const Contract = () => {
  const [user, setUser] = useState(null);
  const provider = new GoogleAuthProvider();
  // for google
  const handleClick = () => {
    signInWithPopup(auth, provider)
      .then((res) => {
        console.log(res)
        setUser(res.user);
      })
      .catch((error) => {
        console.log(error);
        setUser(null);
      });
  };
  // for git hub
  const githubprovider = new GithubAuthProvider();
  const handleClickgithub =()=>{
    signInWithPopup(auth,githubprovider)
    .then(res => {
      console.log(res)
      setUser(res.user)
    })
    .catch(error => {
      console.log(error)
      setUser(error)
    })
  }
  // sing out
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        console.log(null);
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
        setUser(error);
      });
  };
  
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <Helmet>
        <title>Gadget-Heaven || Login</title>
        <meta name="description" content="Helmet application" />
              
      </Helmet>
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h3 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Your Login Page
        </h3>

        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-gray-600">
              Your Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your Name"
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-600">
              Your Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Your Email"
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </form>
        <div className="mt-4">
          {user ? (
            <button
              onClick={handleSignOut}
              type="submit"
              className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-red-600 transition duration-200"
            >
              {" "}
              Sign Out{" "}
            </button>
          ) : (
           <>
            <button onClick={handleClick} type="submit" className="w-full mb-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-200"> {" "}Login Google{" "} </button>
              
            <button onClick={handleClickgithub} type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-200"> {" "}Login GitHub{" "} </button>
           </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contract;
