"use client";

import type React from "react";
import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";

const companies = [
  {
    id: "microsoft",
    name: "Microsoft",
    skills: "C#, SQL Server, Web 2.0, and React",
  },
  {
    id: "google",
    name: "Google",
    skills: "Data Structures, Algorithms, TypeScript, and Cloud",
  },
  {
    id: "amazon",
    name: "Amazon",
    skills: "Java, Distributed Systems, AWS, and SQL",
  },
  {
    id: "meta",
    name: "Meta",
    skills: "React, GraphQL, System Design, and Python",
  },
  {
    id: "apple",
    name: "Apple",
    skills: "Swift, Objective-C, Architecture, and UI Engineering",
  },
];

interface ScheduleAssessmentProps {
  onSubmit?: (companyName: string) => void;
}

export default function ScheduleAssessment({
  onSubmit,
}: ScheduleAssessmentProps) {
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("microsoft");
  const selectedCompany =
    companies.find((c) => c.id === selectedCompanyId) ?? companies[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(selectedCompany.name);
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 text-sm sm:text-base mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Message */}
        <p className="text-center text-sm sm:text-base text-white/95">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one below. You can revisit this page
          to schedule for others.
        </p>

        {/* Company Selection (top row of 3, bottom row of 2 — no duplicates) */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {companies.slice(0, 3).map((company) => {
              const active = selectedCompanyId === company.id;
              return (
                <button
                  key={company.id}
                  type="button"
                  onClick={() => setSelectedCompanyId(company.id)}
                  className={`flex items-center justify-center gap-2 bg-[#333333] rounded-lg px-4 py-3 text-white hover:bg-[#444444] transition-colors min-h-[44px] ${
                    active ? "ring-2 ring-green-400" : ""
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                      active ? "bg-green-400" : "bg-gray-500"
                    }`}
                  />
                  <span>{company.name}</span>
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {companies.slice(3).map((company) => {
              const active = selectedCompanyId === company.id;
              return (
                <button
                  key={company.id}
                  type="button"
                  onClick={() => setSelectedCompanyId(company.id)}
                  className={`flex items-center justify-center gap-2 bg-[#333333] rounded-lg px-4 py-3 text-white hover:bg-[#444444] transition-colors min-h-[44px] ${
                    active ? "ring-2 ring-green-400" : ""
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                      active ? "bg-green-400" : "bg-gray-500"
                    }`}
                  />
                  <span>{company.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Info Box */}
        <div className="bg-[#2d5184]/90 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#f6c648] mt-0.5 shrink-0" />
          <p className="text-sm sm:text-base">
            <strong>{selectedCompany.name}</strong> has authorized you to take
            an assessment for {selectedCompany.skills}.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Country
            </label>
            <div className="relative">
              <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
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

          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Zip Code
            </label>
            <div className="relative">
              <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
                <option value="">Select Zip Code</option>
                <option value="560041">560041</option>
                <option value="110001">110001</option>
                <option value="110002">110002</option>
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

          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Testing Centre
            </label>
            <div className="relative">
              <select className="w-full bg-[#333333] rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] min-h-[44px]">
                <option value="">Select Testing Centre</option>
                <option>Jayanagar Assessment Centre — Bangalore</option>
                <option>Koramangala Assessment Centre — Bangalore</option>
                <option>Connaught Place Centre — New Delhi</option>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium">
                Select a Date
              </label>
              <div className="flex items-center bg-[#333333] rounded-lg px-4 py-3 text-white min-h-[44px]">
                <input
                  type="text"
                  placeholder="MM"
                  maxLength={2}
                  aria-label="Month"
                  className="w-10 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1 text-gray-400">|</span>
                <input
                  type="text"
                  placeholder="DD"
                  maxLength={2}
                  aria-label="Day"
                  className="w-10 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1 text-gray-400">|</span>
                <input
                  type="text"
                  placeholder="YYYY"
                  maxLength={4}
                  aria-label="Year"
                  className="w-14 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5 shrink-0 text-gray-300" />
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Select Time
              </label>
              <div className="flex items-center bg-[#333333] rounded-lg px-4 py-3 text-white min-h-[44px]">
                <input
                  type="text"
                  placeholder="09"
                  maxLength={2}
                  aria-label="Hour"
                  className="w-10 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1 text-gray-400">|</span>
                <input
                  type="text"
                  placeholder="30"
                  maxLength={2}
                  aria-label="Minute"
                  className="w-10 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1 text-gray-400">|</span>
                <input
                  type="text"
                  placeholder="AM"
                  maxLength={2}
                  aria-label="AM or PM"
                  className="w-10 bg-transparent focus:outline-none text-center"
                />
                <Clock className="ml-auto w-5 h-5 shrink-0 text-gray-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="w-full sm:w-auto px-16 py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 min-h-[44px]"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
