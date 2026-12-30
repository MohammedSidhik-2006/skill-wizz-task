"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { Edit, Check, X } from "lucide-react";
import Image from "next/image";
import { updateUserProfile, type SkillKwizUser } from "@/lib/auth-store";

interface EmployerProfileProps {
  user?: SkillKwizUser | null;
  onProfileUpdated?: (user: SkillKwizUser) => void;
}

export default function EmployerProfile({
  user,
  onProfileUpdated,
}: EmployerProfileProps) {
  const buildProfile = (u?: SkillKwizUser | null) => ({
    name: u ? `${u.firstName} ${u.lastName}`.trim() : "Robert Jane",
    company: u?.company || "Amazon",
    department: u?.department || "Human Resource",
    contact: u?.phone || "6380101407",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(() => buildProfile(user));
  const [draft, setDraft] = useState(() => buildProfile(user));

  useEffect(() => {
    const next = buildProfile(user);
    setProfile(next);
    setDraft(next);
  }, [user]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(draft);
    setIsEditing(false);

    if (user) {
      const parts = draft.name.trim().split(/\s+/);
      const firstName = parts[0] || user.firstName;
      const lastName = parts.slice(1).join(" ") || user.lastName;
      const updated = updateUserProfile(user.email, user.role, {
        firstName,
        lastName,
        company: draft.company.trim(),
        department: draft.department.trim(),
        phone: draft.contact.trim(),
      });
      if (updated) onProfileUpdated?.(updated);
    }
  };

  const handleCancel = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-xl p-6">
        <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden bg-gradient-to-b from-gray-300 to-gray-400 shrink-0">
          <Image
            src="/placeholder-user.jpg"
            alt="Employer profile avatar"
            width={160}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 w-full">
          {!isEditing ? (
            <>
              <div className="flex justify-between items-start gap-4">
                <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                  {profile.name}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(profile);
                    setIsEditing(true);
                  }}
                  aria-label="Edit employer profile"
                  className="text-white hover:text-[#f6c648] p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <Edit className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl sm:text-2xl text-white/90 mb-4">
                {profile.company}
              </h3>

              <div className="space-y-2 text-base sm:text-lg">
                <p>
                  <span className="font-medium">Department: </span>
                  {profile.department}
                </p>
                <p>
                  <span className="font-medium">Contact No: </span>
                  {profile.contact}
                </p>
              </div>
            </>
          ) : (
            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-200 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) =>
                      setDraft({ ...draft, name: e.target.value })
                    }
                    required
                    className="w-full bg-[#333333] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-200 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    value={draft.company}
                    onChange={(e) =>
                      setDraft({ ...draft, company: e.target.value })
                    }
                    required
                    className="w-full bg-[#333333] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-200 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    value={draft.department}
                    onChange={(e) =>
                      setDraft({ ...draft, department: e.target.value })
                    }
                    required
                    className="w-full bg-[#333333] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-200 mb-1">
                    Contact No
                  </label>
                  <input
                    type="tel"
                    value={draft.contact}
                    onChange={(e) =>
                      setDraft({ ...draft, contact: e.target.value })
                    }
                    required
                    className="w-full bg-[#333333] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white text-sm font-semibold hover:opacity-95"
                >
                  <Check className="w-4 h-4" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#333333] text-white text-sm hover:bg-[#444444]"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
