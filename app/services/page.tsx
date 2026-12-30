"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

interface PopupState {
  title: string;
  message: string;
  buttonText: string;
  onAfterClose?: () => void;
}

function ServicesPortalContent() {
  const searchParams = useSearchParams();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );
  const [popup, setPopup] = useState<PopupState | null>(null);

  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  useEffect(() => {
    if (searchParams.get("mode") === "signup") {
      setIsLoggedIn(true);
      setUserType((prev) => prev ?? "employee");
      setEmployeeScreen("registration");
      setEmployerScreen("registration");
    }
  }, [searchParams]);

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleSignUp = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleEmployeeRegistrationComplete = () => {
    setPopup({
      title: "Thank You!",
      message:
        "Your employee registration has been created successfully. You can now proceed to schedule your skill assessment.",
      buttonText: "Continue to Assessment",
      onAfterClose: () => setEmployeeScreen("assessment"),
    });
  };

  const handleEmployerRegistrationComplete = () => {
    setPopup({
      title: "Thank You!",
      message:
        "Your employer account has been created successfully. You can now access all employer features.",
      buttonText: "Continue to Profile",
      onAfterClose: () => setEmployerScreen("profile"),
    });
  };

  const handleScheduleSubmitted = (companyName: string) => {
    setPopup({
      title: "Thank You!",
      message: `Your skill assessment slot for ${companyName} has been submitted successfully. Confirmation details will be sent to your registered email.`,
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
              {/* Role switcher for quick navigation between registration/demo views */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    if (
                      userType === "employee" &&
                      employeeScreen === "assessment"
                    ) {
                      setEmployeeScreen("registration");
                    } else {
                      setIsLoggedIn(false);
                    }
                  }}
                  className="inline-flex items-center gap-1 text-white/90 hover:text-white text-sm font-medium"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>
                    {userType === "employee" && employeeScreen === "assessment"
                      ? "Back to Registration"
                      : "Back to Login"}
                  </span>
                </button>

                <div className="flex gap-2">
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
                    Employee Portal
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
                    Employer Portal
                  </button>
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
                        {employerScreen === "profile" && <EmployerProfile />}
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
