"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, ArrowLeft, CheckCircle2 } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
  onSignUp?: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin, onSignUp }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userType);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
  };

  if (isForgotMode) {
    return (
      <div className="text-white">
        <button
          type="button"
          onClick={() => {
            setIsForgotMode(false);
            setResetSent(false);
          }}
          className="inline-flex items-center gap-1.5 text-sm text-blue-300 hover:text-blue-200 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </button>

        <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-2">
          Reset Password
        </h1>
        <p className="text-center text-gray-200 text-sm mb-6">
          Enter your account email and we&apos;ll send password reset
          instructions.
        </p>

        {resetSent ? (
          <div className="bg-white/10 border border-white/20 rounded-xl p-5 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-green-400 mx-auto" />
            <p className="text-sm text-white/95">
              Password reset instructions have been sent to{" "}
              <strong>{resetEmail || "your email"}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsForgotMode(false);
                setResetSent(false);
              }}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 min-h-[44px]"
            >
              Return to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleResetSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="reset-email"
                className="block mb-2 text-sm font-medium"
              >
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  id="reset-email"
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  className="w-full bg-[#333333] rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-95 font-semibold min-h-[44px]"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">Login</h1>
      <p className="text-center text-gray-200 mb-7">
        Sign in to access your SkillKwiz account
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center py-3 px-4 rounded-lg text-white text-sm sm:text-base font-medium transition-colors min-h-[44px] ${
              userType === "employee"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 shadow"
                : "bg-gray-600/70 hover:bg-gray-600"
            }`}
          >
            Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center py-3 px-4 rounded-lg text-white text-sm sm:text-base font-medium transition-colors min-h-[44px] ${
              userType === "employer"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 shadow"
                : "bg-gray-600/70 hover:bg-gray-600"
            }`}
          >
            Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-2 text-sm font-medium">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#333333] rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block mb-2 text-sm font-medium">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#333333] rounded-lg pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button
            type="button"
            onClick={() => {
              setResetEmail(email);
              setResetSent(false);
              setIsForgotMode(true);
            }}
            className="text-blue-300 hover:text-blue-200 hover:underline text-sm"
          >
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-95 font-semibold min-h-[44px]"
        >
          Login
        </button>

        {/* Sign Up Link */}
        <div className="text-center pt-2">
          <p className="text-gray-200 text-sm">
            Don&apos;t have an account?{" "}
            {onSignUp ? (
              <button
                type="button"
                onClick={() => onSignUp(userType)}
                className="text-blue-300 hover:text-blue-200 font-semibold underline"
              >
                Sign Up
              </button>
            ) : (
              <Link
                href="/services?mode=signup"
                className="text-blue-300 hover:text-blue-200 font-semibold underline"
              >
                Sign Up
              </Link>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
