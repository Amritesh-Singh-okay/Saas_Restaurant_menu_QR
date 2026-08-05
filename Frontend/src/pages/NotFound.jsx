import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NotFound = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-[#40513B] flex items-center justify-center p-4 font-sans tracking-wide">
      <div className="bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B] rounded-2xl p-8 sm:p-12 max-w-lg w-full text-center flex flex-col items-center gap-6">
        
        {/* Badge / Big Number */}
        <div className="bg-[#E67E22] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] px-6 py-2 rounded-xl text-[#2F3D2B] font-black text-3xl tracking-widest uppercase">
          404 ERROR
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-black text-[#2F3D2B] tracking-tight uppercase drop-shadow-[2px_2px_0px_#628141]">
          Page Not Found
        </h1>

        {/* Clean, Human Description */}
        <p className="text-[#2F3D2B]/80 font-bold text-base sm:text-lg leading-relaxed">
          The page or restaurant menu link you're trying to reach doesn't exist, has been moved, or the table QR link is invalid.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 w-full mt-4">
          {isAuthenticated ? (
            <button
              onClick={() => navigate("/dashboard")}
              className="flex-1 bg-[#628141] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#E5D9B6] font-black py-3.5 px-6 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Go to Dashboard
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="flex-1 bg-[#E67E22] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black py-3.5 px-6 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14" />
              </svg>
              Back to Login
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default NotFound;
