"use client";

import type React from "react";
import { useState } from "react";
import { Upload } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [resumeName, setResumeName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const handleReset = () => {
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setResumeName("");
  };

  return (
    <div className="text-white">
      <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">
        Employee Registration
      </h2>

      <form onSubmit={handleSubmit} onReset={handleReset} className="space-y-5">
        {/* Name Fields */}
        <div>
          <label className="block mb-2 text-sm font-medium">Name</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="First Name"
              required
              className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
            <input
              type="text"
              placeholder="Last Name"
              required
              className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-2 text-sm font-medium">Email</label>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              required
              className="flex-1 min-w-0 bg-[#333333] rounded-l-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
            <button
              type="button"
              className="bg-[#242424] rounded-r-lg px-4 py-3 text-sm font-medium text-white hover:bg-[#444444] whitespace-nowrap shrink-0 min-h-[44px]"
              onClick={() => setEmailOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {emailOtpSent && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              />
              <span className="text-xs text-[#c3dfff]">
                OTP sent to email (demo code: 123456)
              </span>
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block mb-2 text-sm font-medium">Phone</label>
          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              className="flex-1 min-w-0 bg-[#333333] rounded-l-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
            <button
              type="button"
              className="bg-[#242424] rounded-r-lg px-4 py-3 text-sm font-medium text-white hover:bg-[#444444] whitespace-nowrap shrink-0 min-h-[44px]"
              onClick={() => setPhoneOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {phoneOtpSent && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              />
              <span className="text-xs text-[#c3dfff]">
                OTP sent to phone (demo code: 123456)
              </span>
            </div>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-2 text-sm font-medium">Upload Resume</label>
          <label className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer min-h-[44px]">
            <Upload className="w-5 h-5 mr-2 shrink-0" />
            <span className="truncate text-sm">
              {resumeName || "Upload your Resume"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? "")}
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <button
            type="submit"
            className="px-10 py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 min-h-[44px]"
          >
            Submit
          </button>
          <button
            type="reset"
            className="px-10 py-2.5 rounded-lg bg-[#333333] text-white hover:bg-[#444444] min-h-[44px]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
