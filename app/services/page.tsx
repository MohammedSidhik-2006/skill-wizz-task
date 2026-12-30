"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
  const router = useRouter();

  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<SkillKwizUser | null>(null);
  const [guestView, setGuestView] = useState<"login" | "signup">("login");
  const [signupRole, setSignupRole] = useState<UserRole>("employee");
  const [popup, setPopup] = useState<PopupState | null>(null);

  const [employerTab, setEmployerTab] = useState<
    "profile" | "assessment" | "candidates"
  >("profile");

  const syncFromStorage = useCallback(() => {
    const saved = getSessionUser();
    setCurrentUser(saved);

    const mode = searchParams.get("mode");
    if (saved) {
      // Signed-in users always see their active workspace, never forced back to signup
      if (mode === "signup") {
        router.replace("/services");
      }
    } else {
      setGuestView(mode === "signup" ? "signup" : "login");
    }
    setAuthReady(true);
  }, [searchParams, router]);

  useEffect(() => {
    syncFromStorage();
    window.addEventListener("skillkwiz-auth-changed", syncFromStorage);
    return () => {
      window.removeEventListener("skillkwiz-auth-changed", syncFromStorage);
    };
  }, [syncFromStorage]);

  const handleLogin = (user: SkillKwizUser) => {
    setCurrentUser(user);
    if (user.role === "employer") {
      setEmployerTab("profile");
    }
  };

  const handleStartSignUp = (role: UserRole) => {
    setSignupRole(role);
    setGuestView("signup");
  };

  const handleSignOut = () => {
    setSessionUser(null);
    setCurrentUser(null);
    setGuestView("login");
    router.replace("/services");
  };

  const handleEmployeeRegistrationComplete = (user?: SkillKwizUser) => {
    setPopup({
      title: "Thank You!",
      message: user
        ? `Welcome, ${user.firstName}! Your employee account (${user.email}) has been created. You can now schedule your skill assessment.`
        : "Your employee registration has been created successfully.",
      buttonText: "Continue to Assessment",
      onAfterClose: () => {
        if (user) setCurrentUser(user);
        router.replace("/services");
      },
    });
  };

  const handleEmployerRegistrationComplete = (user?: SkillKwizUser) => {
    setPopup({
      title: "Thank You!",
      message: user
        ? `Welcome, ${user.firstName}! Your employer account for ${user.company ?? "your organization"} (${user.email}) has been created.`
        : "Your employer account has been created successfully.",
      buttonText: "Continue to Profile",
      onAfterClose: () => {
        if (user) setCurrentUser(user);
        setEmployerTab("profile");
        router.replace("/services");
      },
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
          {!authReady ? (
            <div className="bg-gradient-to-br from-[#2d3e6f]/95 to-[#4f5f87]/95 rounded-2xl p-8 max-w-md mx-auto shadow-2xl border border-white/10 text-center text-white/80">
              Loading your portal...
            </div>
          ) : !currentUser ? (
            guestView === "login" ? (
              <div className="bg-gradient-to-br from-[#2d3e6f]/95 to-[#4f5f87]/95 rounded-2xl p-6 sm:p-8 max-w-md mx-auto shadow-2xl border border-white/10">
                <LoginForm
                  onLogin={handleLogin}
                  onSignUp={handleStartSignUp}
                />
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      setGuestView("login");
                      router.replace("/services");
                    }}
                    className="inline-flex items-center gap-1 text-white/90 hover:text-white text-sm font-medium"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Already have an account? Login</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSignupRole("employee")}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                        signupRole === "employee"
                          ? "bg-[#f6c648] text-[#050e2d]"
                          : "bg-white/15 text-white hover:bg-white/25"
                      }`}
                    >
                      Employee Signup
                    </button>
                    <button
                      type="button"
                      onClick={() => setSignupRole("employer")}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                        signupRole === "employer"
                          ? "bg-[#f6c648] text-[#050e2d]"
                          : "bg-white/15 text-white hover:bg-white/25"
                      }`}
                    >
                      Employer Signup
                    </button>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#2d3e6f]/95 to-[#4f5f87]/95 rounded-2xl p-5 sm:p-8 shadow-2xl border border-white/10">
                  {signupRole === "employee" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                    />
                  ) : (
                    <EmployerRegistration
                      onSubmit={handleEmployerRegistrationComplete}
                    />
                  )}
                </div>
              </>
            )
          ) : (
            <>
              {/* Signed-In Workspace Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2 text-white">
                  <span className="inline-flex items-center rounded-full bg-white/15 border border-white/20 px-3.5 py-1 text-xs sm:text-sm font-medium">
                    {currentUser.firstName} {currentUser.lastName} ·{" "}
                    <span className="capitalize ml-1 text-[#f6c648]">
                      {currentUser.role}
                    </span>
                  </span>
                  <span className="text-xs text-white/75 hidden sm:inline">
                    {currentUser.email}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>

              {currentUser.role === "employee" ? (
                <div className="bg-gradient-to-br from-[#2d3e6f]/95 to-[#4f5f87]/95 rounded-2xl p-5 sm:p-8 shadow-2xl border border-white/10">
                  <ScheduleAssessment onSubmit={handleScheduleSubmitted} />
                </div>
              ) : (
                <>
                  {/* Employer Navigation Tabs */}
                  <div className="bg-[#b8bdc7]/35 rounded-xl p-1 mb-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <button
                        type="button"
                        onClick={() => setEmployerTab("profile")}
                        className={`py-2.5 px-4 text-center text-white font-medium text-sm sm:text-base rounded-lg transition-colors ${
                          employerTab === "profile"
                            ? "bg-[#2d5184] shadow"
                            : "hover:bg-white/10"
                        }`}
                      >
                        Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => setEmployerTab("assessment")}
                        className={`py-2.5 px-4 text-center text-white font-medium text-sm sm:text-base rounded-lg transition-colors ${
                          employerTab === "assessment"
                            ? "bg-[#2d5184] shadow"
                            : "hover:bg-white/10"
                        }`}
                      >
                        Assessment Request
                      </button>
                      <button
                        type="button"
                        onClick={() => setEmployerTab("candidates")}
                        className={`py-2.5 px-4 text-center text-white font-medium text-sm sm:text-base rounded-lg transition-colors ${
                          employerTab === "candidates"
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
                    {employerTab === "profile" && (
                      <EmployerProfile
                        user={currentUser}
                        onProfileUpdated={setCurrentUser}
                      />
                    )}
                    {employerTab === "assessment" && (
                      <EmployerAssessmentRequest
                        onSubmit={handleAssessmentRequestSubmitted}
                      />
                    )}
                    {employerTab === "candidates" && (
                      <EmployerCandidateList />
                    )}
                  </div>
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
