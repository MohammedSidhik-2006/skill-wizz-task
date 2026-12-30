"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from "lucide-react";
import {
  authenticateUser,
  findUserByEmail,
  generateDemoOtp,
  isValidEmail,
  updateUserPassword,
  type SkillKwizUser,
  type UserRole,
} from "@/lib/auth-store";

interface LoginFormProps {
  onLogin: (user: SkillKwizUser) => void;
  onSignUp?: (userType: UserRole) => void;
}

export default function LoginForm({ onLogin, onSignUp }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<UserRole>("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Real 2-step Forgot Password state
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState<string | null>(null);
  const [resetCodeInput, setResetCodeInput] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetDone, setResetDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    const res = authenticateUser(email, password, userType);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    onLogin(res.user);
  };

  const handleRequestResetCode = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError(null);

    if (!isValidEmail(resetEmail)) {
      setResetError("Please enter a valid email address.");
      return;
    }

    const user = findUserByEmail(resetEmail);
    if (!user) {
      setResetError(
        "No registered account found for this email. Please sign up first."
      );
      return;
    }

    setResetCode(generateDemoOtp());
    setResetCodeInput("");
    setNewPassword("");
    setConfirmNewPassword("");
  };

  const handleConfirmPasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError(null);

    if (!resetCode || resetCodeInput.trim() !== resetCode) {
      setResetError("Verification code does not match. Please check and retry.");
      return;
    }
    if (newPassword.length < 6) {
      setResetError("New password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setResetError("New passwords do not match.");
      return;
    }

    const res = updateUserPassword(resetEmail, newPassword);
    if (!res.ok) {
      setResetError(res.error);
      return;
    }

    setEmail(res.user.email);
    setUserType(res.user.role);
    setPassword("");
    setResetDone(true);
  };

  const exitForgotMode = () => {
    setIsForgotMode(false);
    setResetCode(null);
    setResetCodeInput("");
    setNewPassword("");
    setConfirmNewPassword("");
    setResetError(null);
    setResetDone(false);
  };

  if (isForgotMode) {
    return (
      <div className="text-white">
        <button
          type="button"
          onClick={exitForgotMode}
          className="inline-flex items-center gap-1.5 text-sm text-blue-300 hover:text-blue-200 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </button>

        <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-2">
          Reset Password
        </h1>
        <p className="text-center text-gray-200 text-sm mb-5">
          {resetDone
            ? "Your password has been updated."
            : !resetCode
            ? "Verify your registered email to receive a reset code."
            : "Enter the verification code and choose a new password."}
        </p>

        {resetError && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-lg bg-red-500/20 border border-red-400/50 px-4 py-3 text-sm text-red-100"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-300" />
            <span>{resetError}</span>
          </div>
        )}

        {resetDone ? (
          <div className="bg-white/10 border border-white/20 rounded-xl p-5 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-green-400 mx-auto" />
            <p className="text-sm text-white/95">
              Password updated for <strong>{resetEmail}</strong>. You can now
              sign in with your new password.
            </p>
            <button
              type="button"
              onClick={exitForgotMode}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 min-h-[44px]"
            >
              Return to Login
            </button>
          </div>
        ) : !resetCode ? (
          <form onSubmit={handleRequestResetCode} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="reset-email"
                className="block mb-2 text-sm font-medium"
              >
                Registered Email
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
              Send Verification Code
            </button>
          </form>
        ) : (
          <form
            onSubmit={handleConfirmPasswordReset}
            noValidate
            className="space-y-4"
          >
            <div className="rounded-lg bg-[#243b6b] border border-[#4ECDC4]/40 px-4 py-3 text-xs sm:text-sm text-[#c3dfff]">
              Verification code sent to <strong>{resetEmail}</strong> (demo
              code: <strong className="text-white">{resetCode}</strong>)
            </div>

            <div>
              <label
                htmlFor="reset-code"
                className="block mb-1.5 text-sm font-medium"
              >
                6-Digit Verification Code
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <KeyRound className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  id="reset-code"
                  type="text"
                  maxLength={6}
                  value={resetCodeInput}
                  onChange={(e) => setResetCodeInput(e.target.value)}
                  placeholder="Enter 6-digit code"
                  className="w-full bg-[#333333] rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="new-password"
                className="block mb-1.5 text-sm font-medium"
              >
                New Password
              </label>
              <input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="confirm-new-password"
                className="block mb-1.5 text-sm font-medium"
              >
                Confirm New Password
              </label>
              <input
                id="confirm-new-password"
                type="password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full bg-[#333333] rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-95 font-semibold min-h-[44px]"
            >
              Update Password
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">Login</h1>
      <p className="text-center text-gray-200 text-sm mb-5">
        Sign in to access your SkillKwiz account
      </p>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-lg bg-red-500/20 border border-red-400/50 px-4 py-3 text-sm text-red-100"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-300" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-2">
          <button
            type="button"
            onClick={() => {
              setUserType("employee");
              setError(null);
            }}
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
            onClick={() => {
              setUserType("employer");
              setError(null);
            }}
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
          <label htmlFor="email" className="block mb-1.5 text-sm font-medium">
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
              placeholder={
                userType === "employee"
                  ? "employee@skillkwiz.com"
                  : "employer@skillkwiz.com"
              }
              className="w-full bg-[#333333] rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="password"
            className="block mb-1.5 text-sm font-medium"
          >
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
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="text-gray-300">
            Demo: <code className="text-[#c3dfff]">Password123</code>
          </span>
          <button
            type="button"
            onClick={() => {
              setResetEmail(email);
              setResetError(null);
              setResetCode(null);
              setResetDone(false);
              setIsForgotMode(true);
            }}
            className="text-blue-300 hover:text-blue-200 hover:underline"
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
        <div className="text-center pt-1">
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
