"use client";

import type React from "react";
import { useState } from "react";
import Image from "next/image";
import EmployeeRegistration from "@/components/employee-registeration";
import EmployerRegistration from "@/components/employer-registeration";
import SuccessMessage from "@/components/success-message";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [signupType, setSignupType] = useState<"employee" | "employer">(
    "employee"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [popup, setPopup] = useState<{
    title: string;
    message: string;
    buttonText: string;
  } | null>(null);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPopup({
      title: "Thank You!",
      message: email
        ? `Signed in successfully as ${email}. You can explore assessments from the Services portal.`
        : "Your sign-in request has been received. You can explore assessments from the Services portal.",
      buttonText: "Close",
    });
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetEmail = resetEmail.trim() || email.trim();
    setPopup({
      title: "Reset Link Sent!",
      message: `If an account exists for ${targetEmail}, password reset instructions have been sent to your inbox.`,
      buttonText: "Back to Sign In",
    });
    setResetEmail("");
    setMode("signin");
  };

  const handleSignupComplete = () => {
    setPopup({
      title: "Thank You for Signing Up!",
      message:
        signupType === "employee"
          ? "Your employee registration has been submitted successfully. We will reach out with your next assessment steps."
          : "Your employer registration has been submitted successfully. You can now access SkillKwiz employer features.",
      buttonText: "Close",
    });
  };

  return (
    <section className="py-14 md:py-20 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl overflow-hidden ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] grid grid-cols-1 md:grid-cols-2">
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
                onClick={() => setMode("signin")}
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
                onClick={() => setMode("signup")}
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
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 text-center md:text-left">
                  Sign in to SkillKwiz
                </h2>

                <form onSubmit={handleSignInSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="home-login-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="home-login-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      required
                      className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="home-login-password" className="sr-only">
                      Password
                    </label>
                    <input
                      id="home-login-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      required
                      className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                    />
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
                              "Google authentication is available in the production deployment. You can continue using Email/Password or create an account via Sign Up.",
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
                              "Apple authentication is available in the production deployment. You can continue using Email/Password or create an account via Sign Up.",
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
                <p className="text-sm text-white/85 mb-5 text-center md:text-left">
                  Enter your registered email address and we&apos;ll send you a
                  password reset link.
                </p>

                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="home-reset-email" className="sr-only">
                      Registered Email
                    </label>
                    <input
                      id="home-reset-email"
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[44px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#f73e5d] hover:bg-[#e13250] text-white p-3 rounded-lg font-semibold transition-colors min-h-[44px]"
                  >
                    Send Reset Link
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
              </div>
            ) : (
              <div className="w-full">
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setSignupType("employee")}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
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
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      signupType === "employer"
                        ? "bg-[#f6c648] text-[#041a4a]"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    Employer
                  </button>
                </div>

                <div className="max-h-[430px] overflow-y-auto pr-1">
                  {signupType === "employee" ? (
                    <EmployeeRegistration onNext={handleSignupComplete} />
                  ) : (
                    <EmployerRegistration onSubmit={handleSignupComplete} />
                  )}
                </div>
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
