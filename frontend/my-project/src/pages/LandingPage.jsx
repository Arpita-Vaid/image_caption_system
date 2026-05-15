import React from "react";
import { Camera, Image, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white flex items-center justify-center px-6">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-indigo-600 p-3 rounded-2xl">
              <Camera size={32} />
            </div>
            <h1 className="text-4xl font-bold">CaptionAI</h1>
          </div>

          <h2 className="text-5xl font-extrabold leading-tight mb-6">
            Generate AI Captions <br /> From Images Instantly
          </h2>

          <p className="text-slate-300 text-lg mb-8">
            Upload any image and get meaningful captions powered by AI.
            Fast, accurate, and smart image understanding.
          </p>

          <div className="flex gap-4">
            <Link to="/login" className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl font-semibold transition">
              Get Started
            </Link>

            <Link to="/signup" className="border border-white/20 hover:bg-white/10 px-6 py-3 rounded-xl font-semibold transition">
              Learn More
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-5 mt-12">
            <div className="bg-white/10 p-5 rounded-2xl border border-white/10">
              <Image className="text-indigo-400 mb-3" />
              <h3 className="font-semibold text-lg">Image Detection</h3>
              <p className="text-sm text-slate-300 mt-2">
                Detects scenes and objects accurately.
              </p>
            </div>

            <div className="bg-white/10 p-5 rounded-2xl border border-white/10">
              <Sparkles className="text-pink-400 mb-3" />
              <h3 className="font-semibold text-lg">AI Generated</h3>
              <p className="text-sm text-slate-300 mt-2">
                Human-like captions generated instantly.
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
            alt="AI"
            className="rounded-3xl shadow-2xl w-full max-w-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
}