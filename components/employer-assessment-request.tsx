"use client";

import type React from "react";
import { useState } from "react";
import { Upload } from "lucide-react";

const AVAILABLE_SKILLS = ["C++", "Python", "Java", "C#", "SQL", "React"];

interface EmployerAssessmentRequestProps {
  onSubmit?: () => void;
}

export default function EmployerAssessmentRequest({
  onSubmit,
}: EmployerAssessmentRequestProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [resumeName, setResumeName] = useState("");

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-6">
        Employer Skill Assessment Request
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Candidate Name */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Candidate Name
          </label>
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

        {/* Candidate Email */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Candidate Email
          </label>
          <input
            type="email"
            placeholder="Enter Email"
            required
            className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
          />
        </div>

        {/* Candidate Phone */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Candidate Phone
          </label>
          <input
            type="tel"
            placeholder="Enter Phone No."
            className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]"
          />
        </div>

        {/* Candidate ID */}
        <div>
          <label className="block mb-2 text-sm font-medium">Candidate ID</label>
          <div className="relative">
            <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
              <option>PAN Card</option>
              <option>Aadhaar Card</option>
              <option>Voter ID</option>
              <option>Passport</option>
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

        {/* Upload Resume */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Upload Resume <span className="text-red-400">*</span>
          </label>
          <label className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer min-h-[44px]">
            <Upload className="w-5 h-5 mr-2 shrink-0" />
            <span className="truncate text-sm">
              {resumeName || "Upload candidate Resume"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? "")}
            />
          </label>
        </div>

        {/* Skills */}
        <div>
          <label className="block mb-2 text-sm font-medium">Skills</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <div className="relative">
              <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
                <option>Job Family</option>
                <option>IT</option>
                <option>Accounting</option>
                <option>Finance</option>
                <option>Law</option>
                <option>Pharmacy</option>
                <option>Architecture</option>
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
            <div className="relative">
              <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
                <option>Skills Family</option>
                <option>Programming Languages</option>
                <option>Frameworks</option>
                <option>Databases</option>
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

          <div className="bg-[#333333] rounded-lg p-3">
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_SKILLS.map((skill) => {
                const selected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    aria-pressed={selected}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      selected
                        ? "bg-white text-[#041a4a]"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cost Unit */}
        <div>
          <label className="block mb-2 text-sm font-medium">Cost Unit</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <div className="relative">
              <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
                <option>HR</option>
                <option>Finance</option>
                <option>Operations</option>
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
            <div className="relative">
              <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
                <option>Talent Acquisition</option>
                <option>Recruitment</option>
                <option>Staffing</option>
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

          <div className="relative">
            <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
              <option>TA-BU1</option>
              <option>TA-BU2</option>
              <option>TA-BU3</option>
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

        {/* Credit Cards */}
        <div>
          <label className="block mb-2 text-sm font-medium">Credit Cards</label>
          <div className="relative">
            <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
              <option>ICICI Card</option>
              <option>HDFC Card</option>
              <option>SBI Card</option>
              <option>Axis Card</option>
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

        {/* Authorization Text */}
        <p className="text-center text-sm text-white/90 pt-1">
          I authorize Delos Infosystems Private Limited to debit the credit card
          account stated above for US $40 as payment for conducting the skill
          assessment of specified job candidate.
        </p>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto px-14 py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 min-h-[44px]"
          >
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
}
