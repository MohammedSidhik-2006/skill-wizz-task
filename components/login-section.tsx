"use client";

import type React from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Eye, EyeOff, KeyRound } from "lucide-react";
import EmployeeRegistration from "@/components/employee-registeration";
import EmployerRegistration from "@/components/employer-registeration";
import SuccessMessage from "@/components/success-message";
import {
  authenticateUser,
  findUserByEmail,
  generateDemoOtp,
  getSessionUser,
  isValidEmail,
  setSessionUser,
  updateUserPassword,
  type SkillKwizUser,
} from "@/lib/auth-store";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [signupType, setSignupType] = useState<"employee" | "employer">(
    "employee"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [sessionUser, setLocalSessionUser] = useState<SkillKwizUser | null>(
    null
  );

  // Real 2-step Forgot Password state
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState<string | null>(null);
  const [resetCodeInput, setResetCodeInput] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [resetError, setResetError] = useState<string | null>(null);

  const [popup, setPopup] = useState<{
    title: string;
    message: string;
    buttonText: string;
  } | null>(null);

  useEffect(() => {
    setLocalSessionUser(getSessionUser());
  }, []);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!isValidEmail(email)) {
      setAuthError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setAuthError("Please enter your password.");
      return;
    }

    const res = authenticateUser(email, password);
    if (!res.ok) {
      setAuthError(res.error);
      return;
    }

    setLocalSessionUser(res.user);
    setPopup({
      title: `Welcome back, ${res.user.firstName}!`,
      message: `Signed in as ${res.user.email} (${res.user.role}). You can now manage your assessments in the Services portal.`,
      buttonText: "Continue",
    });
  };

  const handleRequestResetCode = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError(null);

    if (!isValidEmail(resetEmail)) {
      setResetError("Please enter a valid email address.");
      return;
    }

    const found = findUserByEmail(resetEmail);
    if (!found) {
      setResetError(
        "No registered account found with this email. Please sign up first."
      );
      return;
    }

    setResetCode(generateDemoOtp());
    setResetCodeInput("");
    setNewPassword("");
    setConfirmNewPassword("");
  };

  const handleConfirmReset = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError(null);

    if (!resetCode || resetCodeInput.trim() !== resetCode) {
      setResetError("Verification code does not match. Please try again.");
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
    setPassword("");
    setResetCode(null);
    setResetCodeInput("");
    setNewPassword("");
    setConfirmNewPassword("");
    setMode("signin");
    setPopup({
      title: "Password Updated!",
      message: `Your password for ${res.user.email} has been reset. You can now sign in with your new password.`,
      buttonText: "Sign In",
    });
  };

  const handleSignupComplete = (user?: SkillKwizUser) => {
    if (user) {
      setLocalSessionUser(user);
    }
    setPopup({
      title: "Thank You for Signing Up!",
      message: user
        ? `Welcome, ${user.firstName}! Your ${user.role} account (${user.email}) has been created and saved.`
        : "Your registration has been submitted successfully.",
      buttonText: "Close",
    });
    setMode("signin");
  };

  const handleSignOut = () => {
    setSessionUser(null);
    setLocalSessionUser(null);
    setEmail("");
    setPassword("");
    setAuthError(null);
  };

  return (
    <section className="py-14 md:py-20 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl overflow-hidden ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] grid grid-cols-1 md:grid-cols-2 items-stretch">
          {/* Left side — clean light-themed illustration */}
          <div className="bg-[#f0f7ff] p-6 sm:p-8 flex items-center justify-center">
            <Image
              src="/images/skill-assessment-light.svg"
              alt="SkillKwiz verified skill assessment dashboard illustration"
              width={640}
              height={520}
              loading="lazy"
              className="w-full max-w-md h-auto object-contain"
            />
          </div>

          {/* Right side — Sign In / Sign Up / Reset Password Panel */}
          <div className="bg-[#00418d] p-6 sm:p-8 flex flex-col justify-center">
            {sessionUser && (
              <div className="mb-5 rounded-xl bg-white/10 border border-white/20 p-3.5 flex flex-wrap items-center justify-between gap-2 text-white text-xs sm:text-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                  <span className="truncate">
                    Signed in as <strong>{sessionUser.firstName}</strong> (
                    {sessionUser.role})
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href="/services"
                    className="rounded-md bg-[#f6c648] text-[#041a4a] font-semibold px-2.5 py-1 text-xs hover:bg-[#eab730]"
                  >
                    Portal
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="rounded-md bg-white/15 hover:bg-white/25 px-2.5 py-1 text-xs"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}

            {/* Mode Toggle */}
            <div
              role="tablist"
              aria-label="Account access mode"
              className="grid grid-cols-2 gap-1 bg-[#042578] p-1 rounded-lg mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signin" || mode === "forgot"}
                onClick={() => {
                  setMode("signin");
                  setAuthError(null);
                  setResetError(null);
                }}
                className={`py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  mode === "signin" || mode === "forgot"
                    ? "bg-white text-[#00418d] shadow"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signup"}
                onClick={() => {
                  setMode("signup");
                  setAuthError(null);
                  setResetError(null);
                }}
                className={`py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  mode === "signup"
                    ? "bg-[#f73e5d] text-white shadow"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Sign Up
              </button>
            </div>

            {mode === "signin" ? (
              <div className="w-full">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 text-center md:text-left">
                  Sign in to SkillKwiz
                </h2>

                {authError && (
                  <div
                    role="alert"
                    className="mb-4 flex items-start gap-2 rounded-lg bg-red-500/20 border border-red-400/50 px-3.5 py-2.5 text-xs sm:text-sm text-red-100"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-300" />
                    <span>{authError}</span>
                  </div>
                )}

                <form onSubmit={handleSignInSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="home-login-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="home-login-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email (demo: employee@skillkwiz.com)"
                      required
                      className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="home-login-password" className="sr-only">
                      Password
                    </label>
                    <input
                      id="home-login-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password (demo: Password123)"
                      required
                      className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 p-3 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-800"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <label className="flex items-center text-white cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 mr-2 rounded"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setResetEmail(email);
                        setResetCode(null);
                        setResetError(null);
                        setMode("forgot");
                      }}
                      className="text-[#c3dfff] hover:text-white hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#f73e5d] hover:bg-[#e13250] text-white p-3 rounded-lg font-semibold transition-colors min-h-[44px]"
                  >
                    Sign In
                  </button>

                  <div className="text-center text-white pt-1">
                    <p className="text-sm text-white/85 mb-3">
                      — Or Login with —
                    </p>
                    <div className="flex justify-center space-x-4">
                      <button
                        type="button"
                        aria-label="Sign in with Google"
                        onClick={() =>
                          setPopup({
                            title: "Google Sign-In",
                            message:
                              "OAuth providers require backend client keys in production. Use Email/Password (e.g. employee@skillkwiz.com / Password123) or create a new user via Sign Up.",
                            buttonText: "Close",
                          })
                        }
                        className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                      >
                        <Image
                          src="/images/homepage/google 1.svg"
                          alt="Google"
                          width={22}
                          height={22}
                          loading="lazy"
                        />
                      </button>
                      <button
                        type="button"
                        aria-label="Sign in with Apple"
                        onClick={() =>
                          setPopup({
                            title: "Apple Sign-In",
                            message:
                              "OAuth providers require backend client keys in production. Use Email/Password (e.g. employee@skillkwiz.com / Password123) or create a new user via Sign Up.",
                            buttonText: "Close",
                          })
                        }
                        className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                      >
                        <Image
                          src="/images/homepage/Vector.svg"
                          alt="Apple"
                          width={20}
                          height={20}
                          loading="lazy"
                        />
                      </button>
                    </div>
                  </div>
                </form>

                <p className="text-center text-sm text-white/85 mt-5">
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className="font-semibold text-[#f6c648] hover:underline"
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            ) : mode === "forgot" ? (
              <div className="w-full">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 text-center md:text-left">
                  Reset Password
                </h2>
                <p className="text-sm text-white/85 mb-4 text-center md:text-left">
                  {!resetCode
                    ? "Enter your registered email to receive a 6-digit verification code."
                    : "Enter the verification code and set a new password."}
                </p>

                {resetError && (
                  <div
                    role="alert"
                    className="mb-4 flex items-start gap-2 rounded-lg bg-red-500/20 border border-red-400/50 px-3.5 py-2.5 text-xs sm:text-sm text-red-100"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-300" />
                    <span>{resetError}</span>
                  </div>
                )}

                {!resetCode ? (
                  <form
                    onSubmit={handleRequestResetCode}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <label htmlFor="home-reset-email" className="sr-only">
                        Registered Email
                      </label>
                      <input
                        id="home-reset-email"
                        type="email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        required
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#f73e5d] hover:bg-[#e13250] text-white p-3 rounded-lg font-semibold transition-colors min-h-[44px]"
                    >
                      Send Verification Code
                    </button>

                    <div className="text-center pt-1">
                      <button
                        type="button"
                        onClick={() => setMode("signin")}
                        className="text-sm text-[#c3dfff] hover:text-white hover:underline"
                      >
                        Back to Sign In
                      </button>
                    </div>
                  </form>
                ) : (
                  <form
                    onSubmit={handleConfirmReset}
                    noValidate
                    className="space-y-3.5"
                  >
                    <div className="rounded-lg bg-[#042578] border border-[#c3dfff]/30 px-3.5 py-2.5 text-xs text-[#c3dfff]">
                      Verification code sent to <strong>{resetEmail}</strong>{" "}
                      (demo code: <strong className="text-white">{resetCode}</strong>)
                    </div>

                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-gray-500 absolute left-3 top-3.5 pointer-events-none" />
                      <input
                        type="text"
                        maxLength={6}
                        value={resetCodeInput}
                        onChange={(e) => setResetCodeInput(e.target.value)}
                        placeholder="Enter 6-digit code"
                        required
                        className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 pl-9 pr-3 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                      />
                    </div>

                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New password (min 6 characters)"
                      required
                      className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                    />

                    <input
                      type="password"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="Confirm new password"
                      required
                      className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                    />

                    <button
                      type="submit"
                      className="w-full bg-[#f73e5d] hover:bg-[#e13250] text-white p-3 rounded-lg font-semibold transition-colors min-h-[44px]"
                    >
                      Update Password
                    </button>

                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setResetCode(null);
                          setResetError(null);
                        }}
                        className="text-xs text-[#c3dfff] hover:text-white hover:underline"
                      >
                        Use a different email
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="w-full">
                <div className="grid grid-cols-2 gap-2 mb-5">
                  <button
                    type="button"
                    onClick={() => setSignupType("employee")}
                    className={`py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                      signupType === "employee"
                        ? "bg-[#f6c648] text-[#041a4a]"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    Employee
                  </button>
                  <button
                    type="button"
                    onClick={() => setSignupType("employer")}
                    className={`py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                      signupType === "employer"
                        ? "bg-[#f6c648] text-[#041a4a]"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    Employer
                  </button>
                </div>

                {signupType === "employee" ? (
                  <EmployeeRegistration onNext={handleSignupComplete} />
                ) : (
                  <EmployerRegistration onSubmit={handleSignupComplete} />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {popup && (
        <SuccessMessage
          title={popup.title}
          message={popup.message}
          buttonText={popup.buttonText}
          onContinue={() => setPopup(null)}
        />
      )}
    </section>
  );
}
