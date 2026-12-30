"use client";

import type React from "react";
import { useState } from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import {
  generateDemoOtp,
  isValidEmail,
  isValidPhone,
  registerUser,
  type SkillKwizUser,
} from "@/lib/auth-store";

interface EmployerRegistrationProps {
  onSubmit: (user?: SkillKwizUser) => void;
}

export default function EmployerRegistration({
  onSubmit,
}: EmployerRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [emailOtpCode, setEmailOtpCode] = useState<string | null>(null);
  const [emailOtpInput, setEmailOtpInput] = useState("");
  const [phoneOtpCode, setPhoneOtpCode] = useState<string | null>(null);
  const [phoneOtpInput, setPhoneOtpInput] = useState("");

  const [authorized, setAuthorized] = useState<"yes" | "no" | null>(null);
  const [authorizationDetails, setAuthorizationDetails] = useState("");
  const [department, setDepartment] = useState("Human Resources");
  const [error, setError] = useState<string | null>(null);

  const handleSendEmailOtp = () => {
    setError(null);
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address before requesting an OTP.");
      return;
    }
    const code = generateDemoOtp();
    setEmailOtpCode(code);
    setEmailOtpInput("");
  };

  const handleSendPhoneOtp = () => {
    setError(null);
    if (!isValidPhone(phone)) {
      setError("Please enter a valid phone number (7–15 digits) before requesting an OTP.");
      return;
    }
    const code = generateDemoOtp();
    setPhoneOtpCode(code);
    setPhoneOtpInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim()) {
      setError("Please enter both your first and last name.");
      return;
    }
    if (!company.trim()) {
      setError("Please enter your company name.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (!isValidPhone(phone)) {
      setError("Please enter a valid phone number (7–15 digits).");
      return;
    }
    if (emailOtpCode && emailOtpInput.trim() !== emailOtpCode) {
      setError("Email OTP does not match the verification code shown.");
      return;
    }
    if (phoneOtpCode && phoneOtpInput.trim() !== phoneOtpCode) {
      setError("Phone OTP does not match the verification code shown.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!authorized) {
      setError("Please indicate whether you are authorized to pay.");
      return;
    }

    const res = registerUser({
      role: "employer",
      firstName,
      lastName,
      company,
      email,
      phone,
      password,
      department,
      authorizedToPay: authorized,
      authorizationDetails: authorizationDetails.trim() || undefined,
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    onSubmit(res.user);
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setEmailOtpCode(null);
    setEmailOtpInput("");
    setPhoneOtpCode(null);
    setPhoneOtpInput("");
    setAuthorized(null);
    setAuthorizationDetails("");
    setDepartment("Human Resources");
    setError(null);
  };

  return (
    <div className="text-white">
      <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-5">
        Employer Registration
      </h2>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-lg bg-red-500/20 border border-red-400/50 px-4 py-3 text-sm text-red-100"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-300" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} onReset={handleReset} noValidate className="space-y-4">
        {/* Name Fields */}
        <div>
          <label className="block mb-1.5 text-sm font-medium">Name</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              required
              className="w-full bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              required
              className="w-full bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
          </div>
        </div>

        {/* Company Field */}
        <div>
          <label className="block mb-1.5 text-sm font-medium">Company</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter Company Name"
            required
            className="w-full bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
          />
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-1.5 text-sm font-medium">Email</label>
          <div className="flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Work Email"
              required
              className="flex-1 min-w-0 bg-[#333333] rounded-l-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
            <button
              type="button"
              className="bg-[#242424] rounded-r-lg px-4 py-2.5 text-sm font-medium text-white hover:bg-[#444444] whitespace-nowrap shrink-0 min-h-[44px]"
              onClick={handleSendEmailOtp}
            >
              {emailOtpCode ? "Resend OTP" : "Get OTP"}
            </button>
          </div>
          {emailOtpCode && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={emailOtpInput}
                onChange={(e) => setEmailOtpInput(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-40 bg-[#333333] rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              />
              <span className="text-xs text-[#c3dfff]">
                OTP sent (demo code: <strong>{emailOtpCode}</strong>)
              </span>
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block mb-1.5 text-sm font-medium">Phone</label>
          <div className="flex">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              required
              className="flex-1 min-w-0 bg-[#333333] rounded-l-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
            <button
              type="button"
              className="bg-[#242424] rounded-r-lg px-4 py-2.5 text-sm font-medium text-white hover:bg-[#444444] whitespace-nowrap shrink-0 min-h-[44px]"
              onClick={handleSendPhoneOtp}
            >
              {phoneOtpCode ? "Resend OTP" : "Get OTP"}
            </button>
          </div>
          {phoneOtpCode && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={phoneOtpInput}
                onChange={(e) => setPhoneOtpInput(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-40 bg-[#333333] rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              />
              <span className="text-xs text-[#c3dfff]">
                OTP sent (demo code: <strong>{phoneOtpCode}</strong>)
              </span>
            </div>
          )}
        </div>

        {/* Password Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block mb-1.5 text-sm font-medium">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                required
                className="w-full bg-[#333333] rounded-lg pl-4 pr-10 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
          <div>
            <label className="block mb-1.5 text-sm font-medium">
              Confirm Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              required
              className="w-full bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
          </div>
        </div>

        {/* Authorization */}
        <div>
          <label className="block mb-1.5 text-sm font-medium">
            Are you Authorized to Pay?
          </label>
          <div className="flex items-center space-x-6 mb-2">
            <label className="flex items-center cursor-pointer text-sm">
              <input
                type="radio"
                name="authorized"
                className="mr-2"
                onChange={() => setAuthorized("yes")}
                checked={authorized === "yes"}
              />
              Yes
            </label>
            <label className="flex items-center cursor-pointer text-sm">
              <input
                type="radio"
                name="authorized"
                className="mr-2"
                onChange={() => setAuthorized("no")}
                checked={authorized === "no"}
              />
              No
            </label>
          </div>
          {authorized === "yes" && (
            <input
              type="text"
              value={authorizationDetails}
              onChange={(e) => setAuthorizationDetails(e.target.value)}
              placeholder="Authorization Details (optional)"
              className="w-full bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            />
          )}
        </div>

        {/* Department */}
        <div>
          <label className="block mb-1.5 text-sm font-medium">Department</label>
          <div className="relative">
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-[#333333] rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
            >
              <option>Human Resources</option>
              <option>Engineering</option>
              <option>Marketing</option>
              <option>Sales</option>
              <option>Finance</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="submit"
            className="px-10 py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 min-h-[44px]"
          >
            Create Account
          </button>
          <button
            type="reset"
            className="px-8 py-2.5 rounded-lg bg-[#333333] text-white hover:bg-[#444444] min-h-[44px]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
