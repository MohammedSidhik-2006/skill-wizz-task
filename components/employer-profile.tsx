"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import { Edit, Check, X, Camera, Trash2 } from "lucide-react";
import {
  compressAvatarImage,
  updateUserProfile,
  type SkillKwizUser,
} from "@/lib/auth-store";

interface EmployerProfileProps {
  user?: SkillKwizUser | null;
  onProfileUpdated?: (user: SkillKwizUser) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "SK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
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
    avatar: u?.avatar || "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(() => buildProfile(user));
  const [draft, setDraft] = useState(() => buildProfile(user));
  const [avatarInfo, setAvatarInfo] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const next = buildProfile(user);
    setProfile(next);
    setDraft(next);
  }, [user]);

  const handleAvatarSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setAvatarError(null);
    try {
      const compressed = await compressAvatarImage(file);
      const kb = Math.max(1, Math.round((compressed.length * 0.75) / 1024));
      setAvatarInfo(`Compressed to ~${kb} KB`);

      setProfile((prev) => ({ ...prev, avatar: compressed }));
      setDraft((prev) => ({ ...prev, avatar: compressed }));

      if (user) {
        const updated = updateUserProfile(user.email, user.role, {
          avatar: compressed,
        });
        if (updated) onProfileUpdated?.(updated);
      }
    } catch (err) {
      setAvatarError(
        err instanceof Error ? err.message : "Failed to process image."
      );
    }
  };

  const handleRemoveAvatar = () => {
    setAvatarInfo(null);
    setAvatarError(null);
    setProfile((prev) => ({ ...prev, avatar: "" }));
    setDraft((prev) => ({ ...prev, avatar: "" }));
    if (user) {
      const updated = updateUserProfile(user.email, user.role, {
        avatar: "",
      });
      if (updated) onProfileUpdated?.(updated);
    }
  };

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
        avatar: draft.avatar,
      });
      if (updated) onProfileUpdated?.(updated);
    }
  };

  const handleCancel = () => {
    setDraft(profile);
    setIsEditing(false);
    setAvatarError(null);
  };

  const activeAvatar = isEditing ? draft.avatar : profile.avatar;
  const activeName = isEditing ? draft.name : profile.name;

  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-xl p-6">
        {/* Avatar + Lightweight Upload Controls */}
        <div className="flex flex-col items-center gap-2.5 shrink-0">
          <div className="relative group w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden bg-gradient-to-br from-[#00418d] to-[#2d8a84] ring-4 ring-white/20 flex items-center justify-center shadow-lg">
            {activeAvatar ? (
              <img
                src={activeAvatar}
                alt={`${activeName} profile`}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl sm:text-5xl font-bold text-white tracking-wide select-none">
                {getInitials(activeName)}
              </span>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload profile photo"
              className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs font-medium gap-1"
            >
              <Camera className="w-6 h-6" />
              <span>Change Photo</span>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleAvatarSelect}
            className="hidden"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#c3dfff] hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              {activeAvatar ? "Change Pic" : "Add Profile Pic"}
            </button>
            {activeAvatar && (
              <button
                type="button"
                onClick={handleRemoveAvatar}
                aria-label="Remove profile photo"
                className="inline-flex items-center text-xs text-red-200 hover:text-red-100 bg-red-500/20 hover:bg-red-500/30 p-1.5 rounded-full transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {avatarInfo && (
            <span className="text-[11px] text-emerald-300">{avatarInfo}</span>
          )}
          {avatarError && (
            <span className="text-[11px] text-red-300 max-w-[180px] text-center">
              {avatarError}
            </span>
          )}
        </div>

        {/* Profile Info / Edit Form */}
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
