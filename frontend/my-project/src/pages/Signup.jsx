import React from "react";
import { User, Mail, Lock } from "lucide-react";

export default function Signup() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl text-white">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Create Account</h2>
          <p className="text-slate-300 mt-2">
            Sign up and start generating captions
          </p>
        </div>

        <form className="space-y-5">

          <div>
            <label className="text-sm text-slate-300">Full Name</label>

            <div className="mt-2 flex items-center bg-white/10 rounded-xl px-4 border border-white/10 focus-within:border-indigo-500">
              <User size={18} className="text-slate-400" />

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-transparent outline-none px-3 py-3 text-white placeholder-slate-400"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-300">Email</label>

            <div className="mt-2 flex items-center bg-white/10 rounded-xl px-4 border border-white/10 focus-within:border-indigo-500">
              <Mail size={18} className="text-slate-400" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent outline-none px-3 py-3 text-white placeholder-slate-400"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-300">Password</label>

            <div className="mt-2 flex items-center bg-white/10 rounded-xl px-4 border border-white/10 focus-within:border-indigo-500">
              <Lock size={18} className="text-slate-400" />

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full bg-transparent outline-none px-3 py-3 text-white placeholder-slate-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition py-3 rounded-xl font-semibold text-lg"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}