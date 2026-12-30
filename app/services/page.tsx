"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { ChevronLeft, LogOut } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";
import {
  getSessionUser,
  setSessionUser,
  type SkillKwizUser,
  type UserRole,
} from "@/lib/auth-store";

interface PopupState {
  title: string;
  message: string;
  buttonText: string;
  onAfterClose?: () => void;
}

function ServicesPortalContent() {
  const searchParams = useSearchParams();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<UserRole | null>(null);
  const [currentUser, setCurrentUser] = useState<SkillKwizUser | null>(null);
  const [isSignupView, setIsSignupView] = useState(false);
  const [popup, setPopup] = useState<PopupState | null>(null);

  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("assessment");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("profile");

  useEffect(() => {
    const mode = searchParams.get("mode");
    if (mode === "signup") {
      setIsLoggedIn(true);
      setIsSignupView(true);
      setUserType((prev) => prev ?? "employee");
      setEmployeeScreen("registration");
      setEmployerScreen("registration");
      return;
    }

    const saved = getSessionUser();
    if (saved) {
      setCurrentUser(saved);
      setIsLoggedIn(true);
      setIsSignupView(false);
      setUserType(saved.role);
      setEmployeeScreen("assessment");
      setEmployerScreen("profile");
    }
  }, [searchParams]);

  const handleLogin = (user: SkillKwizUser) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    setIsSignupView(false);
    setUserType(user.role);
    if (user.role === "employer") {
      setEmployerScreen("profile");
    } else {
      setEmployeeScreen("assessment");
    }
  };

  const handleSignUp = (type: UserRole) => {
    setIsLoggedIn(true);
    setIsSignupView(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleSignOut = () => {
    setSessionUser(null);
    setCurrentUser(null);
    setIsLoggedIn(false);
    setIsSignupView(false);
    setUserType(null);
  };

  const handleEmployeeRegistrationComplete = (user?: SkillKwizUser) => {
    if (user) setCurrentUser(user);
    setIsSignupView(false);
    setPopup({
      title: "Thank You!",
      message: user
        ? `Welcome, ${user.firstName}! Your employee account (${user.email}) has been created. You can now schedule your skill assessment.`
        : "Your employee registration has been created successfully. You can now proceed to schedule your skill assessment.",
      buttonText: "Continue to Assessment",
      onAfterClose: () => setEmployeeScreen("assessment"),
    });
  };

  const handleEmployerRegistrationComplete = (user?: SkillKwizUser) => {
    if (user) setCurrentUser(user);
    setIsSignupView(false);
    setPopup({
      title: "Thank You!",
      message: user
        ? `Welcome, ${user.firstName}! Your employer account for ${user.company ?? "your organization"} (${user.email}) has been created.`
        : "Your employer account has been created successfully. You can now access all employer features.",
      buttonText: "Continue to Profile",
      onAfterClose: () => setEmployerScreen("profile"),
    });
  };

  const handleScheduleSubmitted = (companyName: string) => {
    setPopup({
      title: "Thank You!",
      message: `Your skill assessment slot for ${companyName} has been submitted successfully. Confirmation details will be sent to ${
        currentUser?.email ?? "your registered email"
      }.`,
      buttonText: "Close",
    });
  };

  const handleAssessmentRequestSubmitted = () => {
    setPopup({
      title: "Thank You!",
      message:
        "Your employer skill assessment request has been submitted successfully. The candidate will receive scheduling instructions shortly.",
      buttonText: "Close",
    });
  };

  const closePopup = () => {
    const callback = popup?.onAfterClose;
    setPopup(null);
    callback?.();
  };

  return (
    <div className="min-h-screen bg-[#050e2d] relative overflow-x-clip pb-14">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/servicespage/services-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#050e2d]/45" />
      </div>

      {/* Consistent clearance below fixed pill header */}
      <div className="relative z-10 pt-24 sm:pt-28 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          {!isLoggedIn ? (
            <div className="bg-gradient-to-br from-[#2d3e6f]/95 to-[#4f5f87]/95 rounded-2xl p-6 sm:p-8 max-w-md mx-auto shadow-2xl border border-white/10">
              <LoginForm onLogin={handleLogin} onSignUp={handleSignUp} />
            </div>
          ) : (
            <>
              {/* Top Portal Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        !isSignupView &&
                        userType === "employee" &&
                        employeeScreen === "assessment"
                      ) {
                        setIsLoggedIn(false);
                      } else {
                        setIsLoggedIn(false);
                        setIsSignupView(false);
                      }
                    }}
                    className="inline-flex items-center gap-1 text-white/90 hover:text-white text-sm font-medium"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Back to Login</span>
                  </button>

                  {currentUser && !isSignupView && (
                    <span className="hidden sm:inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs text-white/90">
                      {currentUser.firstName} {currentUser.lastName} ({currentUser.email})
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isSignupView ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setUserType("employee");
                          setEmployeeScreen("registration");
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                          userType === "employee"
                            ? "bg-[#f6c648] text-[#050e2d]"
                            : "bg-white/15 text-white hover:bg-white/25"
                        }`}
                      >
                        Employee Signup
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserType("employer");
                          setEmployerScreen("registration");
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                          userType === "employer"
                            ? "bg-[#f6c648] text-[#050e2d]"
                            : "bg-white/15 text-white hover:bg-white/25"
                        }`}
                      >
                        Employer Signup
                      </button>
                    </>
                  ) : (
                    currentUser && (
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    )
                  )}
                </div>
              </div>

              {userType === "employee" ? (
                <div className="bg-gradient-to-br from-[#2d3e6f]/95 to-[#4f5f87]/95 rounded-2xl p-5 sm:p-8 shadow-2xl border border-white/10">
                  {employeeScreen === "registration" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                    />
                  ) : (
                    <ScheduleAssessment onSubmit={handleScheduleSubmitted} />
                  )}
                </div>
              ) : (
                <>
                  {employerScreen === "registration" ? (
                    <div className="bg-gradient-to-br from-[#2d3e6f]/95 to-[#4f5f87]/95 rounded-2xl p-5 sm:p-8 shadow-2xl border border-white/10">
                      <EmployerRegistration
                        onSubmit={handleEmployerRegistrationComplete}
                      />
                    </div>
                  ) : (
                    <>
                      {/* Employer Navigation Tabs */}
                      <div className="bg-[#b8bdc7]/35 rounded-xl p-1 mb-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("profile")}
                            className={`py-2.5 px-4 text-center text-white font-medium text-sm sm:text-base rounded-lg transition-colors ${
                              employerScreen === "profile"
                                ? "bg-[#2d5184] shadow"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Profile
                          </button>
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("assessment")}
                            className={`py-2.5 px-4 text-center text-white font-medium text-sm sm:text-base rounded-lg transition-colors ${
                              employerScreen === "assessment"
                                ? "bg-[#2d5184] shadow"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Assessment Request
                          </button>
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("candidates")}
                            className={`py-2.5 px-4 text-center text-white font-medium text-sm sm:text-base rounded-lg transition-colors ${
                              employerScreen === "candidates"
                                ? "bg-[#2d5184] shadow"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Candidate List
                          </button>
                        </div>
                      </div>

                      {/* Employer Content */}
                      <div className="bg-gradient-to-br from-[#2d3e6f]/95 to-[#4f5f87]/95 rounded-2xl p-5 sm:p-8 shadow-2xl border border-white/10">
                        {employerScreen === "profile" && (
                          <EmployerProfile
                            user={currentUser}
                            onProfileUpdated={setCurrentUser}
                          />
                        )}
                        {employerScreen === "assessment" && (
                          <EmployerAssessmentRequest
                            onSubmit={handleAssessmentRequestSubmitted}
                          />
                        )}
                        {employerScreen === "candidates" && (
                          <EmployerCandidateList />
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {popup && (
        <SuccessMessage
          title={popup.title}
          message={popup.message}
          buttonText={popup.buttonText}
          onContinue={closePopup}
        />
      )}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050e2d] pt-28 flex justify-center text-white">
          Loading portal...
        </div>
      }
    >
      <ServicesPortalContent />
    </Suspense>
  );
}
