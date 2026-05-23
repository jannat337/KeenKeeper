import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center space-y-4">
        <p className="text-8xl font-black text-[#244D3F]">404</p>
        <h1 className="text-2xl font-bold text-[#1E1E1E]">Page Not Found</h1>
        <p className="text-gray-400 text-sm max-w-xs mx-auto">
          This page does not exist. Let us get you back on track.
        </p>
        <Link to="/" className="inline-flex items-center gap-2 bg-[#244D3F] text-white px-6 py-3 rounded-xl font-medium text-sm hover:opacity-90 transition mt-2">
          <Home className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    </div>
  );
}