"use client";

import { useState, useMemo } from "react";
import { Search, MapPin, Download } from "lucide-react";

const SAMPLE_REPORT_URL = "/downloads/skillkwiz-sample-report.pdf";

const candidates = [
  {
    id: 1,
    name: "K. Pradeep Kishor",
    initial: "P",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    jobFamily: "software",
    gender: "male" as const,
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "Manoj",
    initial: "M",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    jobFamily: "software",
    gender: "male" as const,
    color: "bg-yellow-600",
  },
  {
    id: 3,
    name: "Kasiro",
    initial: "K",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    jobFamily: "data",
    gender: "male" as const,
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Ravi",
    initial: "R",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    jobFamily: "software",
    gender: "male" as const,
    color: "bg-blue-800",
  },
];

export default function EmployerCandidateList() {
  const [query, setQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [selectedGenders, setSelectedGenders] = useState<string[]>([
    "male",
    "female",
  ]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleGender = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const clearFilters = () => {
    setQuery("");
    setLocationFilter("");
    setJobFamily("");
    setSelectedGenders(["male", "female"]);
    setSelectedSkills([]);
  };

  const filteredCandidates = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = locationFilter.trim().toLowerCase();
    return candidates.filter((c) => {
      if (q) {
        const matchesName = c.name.toLowerCase().includes(q);
        const matchesSkill = c.skills.some((s) => s.toLowerCase().includes(q));
        if (!matchesName && !matchesSkill) return false;
      }
      if (loc && !c.location.toLowerCase().includes(loc)) return false;
      if (jobFamily && c.jobFamily !== jobFamily) return false;
      if (
        selectedGenders.length > 0 &&
        !selectedGenders.includes(c.gender)
      ) {
        return false;
      }
      if (
        selectedSkills.length > 0 &&
        !selectedSkills.some((sk) => c.skills.includes(sk))
      ) {
        return false;
      }
      return true;
    });
  }, [query, locationFilter, jobFamily, selectedGenders, selectedSkills]);

  return (
    <div className="text-white">
      {/* Responsive Search Bar */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="bg-[#1a2b4a] rounded-2xl md:rounded-full overflow-hidden mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-600/80">
          <div className="flex items-center px-4 py-3">
            <Search className="w-5 h-5 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Candidate name or skill"
              className="bg-transparent w-full min-w-0 focus:outline-none text-white placeholder-gray-400 text-sm"
            />
          </div>
          <div className="flex items-center px-4 py-3">
            <MapPin className="w-5 h-5 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full min-w-0 focus:outline-none text-white placeholder-gray-400 text-sm"
            />
          </div>
          <div className="flex items-center px-4 py-3">
            <div className="relative w-full">
              <select
                aria-label="Filter by job family"
                value={jobFamily}
                onChange={(e) => setJobFamily(e.target.value)}
                className="w-full bg-transparent appearance-none focus:outline-none text-white text-sm pr-6"
              >
                <option className="text-gray-900" value="">
                  Job Family
                </option>
                <option className="text-gray-900" value="software">
                  Software Development
                </option>
                <option className="text-gray-900" value="data">
                  Data Science
                </option>
                <option className="text-gray-900" value="design">
                  Design
                </option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none">
                <svg
                  className="w-4 h-4 text-white"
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
          <div className="flex items-center justify-between gap-2 px-4 py-2.5">
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm text-gray-200 hover:text-white px-2 py-1"
            >
              Clear
            </button>
            <button
              type="submit"
              className="bg-[#00bcd4] text-white text-sm font-medium px-5 py-1.5 rounded-full hover:bg-[#00a5bb] transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Section */}
        <div className="lg:col-span-1">
          <div className="bg-[#4a63b3] rounded-xl overflow-hidden">
            <div className="p-4 text-lg font-semibold">Filter</div>

            <div className="border-t border-blue-400/60 p-4">
              <h3 className="text-base font-medium mb-3">Gender</h3>
              <div className="flex flex-wrap lg:flex-col gap-3">
                <label className="flex items-center cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("male")}
                    onChange={() => toggleGender("male")}
                    className="w-4 h-4 mr-2"
                  />
                  Male
                </label>
                <label className="flex items-center cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    checked={selectedGenders.includes("female")}
                    onChange={() => toggleGender("female")}
                    className="w-4 h-4 mr-2"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="border-t border-blue-400/60 p-4">
              <h3 className="text-base font-medium mb-3">Skills</h3>
              <div className="flex flex-wrap lg:flex-col gap-3">
                {["C#", "Java", "SQL", "Python"].map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center cursor-pointer text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 mr-2"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between text-xs sm:text-sm text-white/80 px-1">
            <span>
              Showing <strong className="text-white">{filteredCandidates.length}</strong>{" "}
              of {candidates.length} candidates
            </span>
          </div>
          {filteredCandidates.length === 0 ? (
            <div className="bg-[#4a63b3]/80 rounded-xl p-6 text-center text-white/90">
              No candidates match the selected filters.
            </div>
          ) : (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#4a63b3]/85 rounded-xl p-4 sm:p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-xl font-bold shrink-0`}
                    >
                      {candidate.initial}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-xl font-semibold truncate">
                        {candidate.name}
                      </h3>
                      <p className="text-gray-200 text-sm">
                        {candidate.company}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs sm:text-sm text-white/90">
                        <span>Skills: {candidate.skills.join(", ")}</span>
                        <span className="hidden sm:inline text-white/50">|</span>
                        <span>Percentile: {candidate.percentile}</span>
                        <span className="hidden sm:inline text-white/50">|</span>
                        <span className="inline-flex items-center">
                          <MapPin className="w-3.5 h-3.5 mr-1 shrink-0" />
                          {candidate.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={SAMPLE_REPORT_URL}
                    download="skillkwiz-sample-report.pdf"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#00bcd4] text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-[#00a5bb] transition-colors shrink-0 min-h-[40px]"
                  >
                    <Download className="w-4 h-4" />
                    View Report
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
