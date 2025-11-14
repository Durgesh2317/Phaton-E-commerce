import React from "react";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import Header from "../components/Header";
import Footer from "../components/Footer";

const SignUpPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <div className="flex-grow flex flex-col md:flex-row items-center justify-center px-4 sm:px-6 lg:px-20 py-8">
        <div className="flex-1 flex justify-center mb-8 md:mb-0">
          <img
            src="/signup.png"
            alt="Sign up illustration"
            className="w-full max-w-sm md:max-w-md lg:max-w-lg object-cover"
          />
        </div>

        <div className="flex-1 max-w-md w-full flex flex-col">
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md">
            <div className="flex justify-end mb-6">
              <span className="text-sm mt-2 sm:text-base mr-2">Already have an account?</span>
              <Link to="/signin">
                <button className="px-3 cursor-pointer py-1 sm:px-4 sm:py-2 border border-indigo-500 rounded-full text-indigo-600 font-semibold hover:bg-indigo-50 transition">
                  SIGN IN
                </button>
              </Link>
            </div>
            <h1 className="text-blue-700 text-2xl sm:text-3xl font-bold mb-1">
              Welcome to Phaton!
            </h1>
            <h2 className="text-gray-800 text-base sm:text-lg font-medium mb-6 sm:mb-8">
              Register your account
            </h2>

            <div className="mb-4">
              <label className="block mb-1 text-gray-700 font-medium">Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-1 text-gray-700 font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-1 text-gray-700 font-medium">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <button className="w-full cursor-pointer py-2 sm:py-3 rounded-full bg-[#2B4050] text-white font-medium text-base sm:text-lg shadow-md hover:bg-[#1f2f3a] transition mb-6">
              Sign Up
            </button>

            <div className="text-center">
              <p className="text-gray-700 text-sm sm:text-base mb-3">Create account with</p>
              <div className="flex justify-center gap-4">
                <button className="w-10 cursor-pointer h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white hover:bg-gray-100 transition">
                  <FcGoogle className="text-xl" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SignUpPage;
