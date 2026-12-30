export type UserRole = "employee" | "employer";

export interface SkillKwizUser {
  id: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  company?: string;
  department?: string;
  authorizedToPay?: "yes" | "no" | null;
  authorizationDetails?: string;
  resumeName?: string;
  avatar?: string;
  createdAt: string;
}

const USERS_KEY = "skillkwiz_users_v1";
const SESSION_KEY = "skillkwiz_session_v1";

const DEFAULT_USERS: SkillKwizUser[] = [
  {
    id: "demo-employee-1",
    role: "employee",
    firstName: "Aarav",
    lastName: "Sharma",
    email: "employee@skillkwiz.com",
    phone: "9876543210",
    password: "Password123",
    resumeName: "Aarav_Sharma_Resume.pdf",
    createdAt: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "demo-employer-1",
    role: "employer",
    firstName: "Robert",
    lastName: "Jane",
    email: "employer@skillkwiz.com",
    phone: "6380101407",
    password: "Password123",
    company: "Amazon",
    department: "Human Resource",
    authorizedToPay: "yes",
    createdAt: "2025-01-01T00:00:00.000Z",
  },
];

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getUsers(): SkillKwizUser[] {
  if (!isBrowser()) return DEFAULT_USERS;
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) {
      window.localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    const parsed = JSON.parse(raw) as SkillKwizUser[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_USERS;
  } catch {
    return DEFAULT_USERS;
  }
}

function saveUsers(users: SkillKwizUser[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota errors
  }
}

export function getSessionUser(): SkillKwizUser | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as { email?: string; role?: UserRole };
    if (!session?.email) return null;
    const users = getUsers();
    return (
      users.find(
        (u) =>
          u.email.toLowerCase() === session.email!.toLowerCase() &&
          (!session.role || u.role === session.role)
      ) ?? null
    );
  } catch {
    return null;
  }
}

export function setSessionUser(user: SkillKwizUser | null): void {
  if (!isBrowser()) return;
  try {
    if (!user) {
      window.localStorage.removeItem(SESSION_KEY);
    } else {
      window.localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ email: user.email, role: user.role })
      );
    }
    window.dispatchEvent(new Event("skillkwiz-auth-changed"));
  } catch {
    // Ignore storage errors
  }
}

export function registerUser(
  input: Omit<SkillKwizUser, "id" | "createdAt">
): { ok: true; user: SkillKwizUser } | { ok: false; error: string } {
  const normalizedEmail = input.email.trim().toLowerCase();
  const users = getUsers();
  const exists = users.some(
    (u) =>
      u.email.toLowerCase() === normalizedEmail && u.role === input.role
  );
  if (exists) {
    return {
      ok: false,
      error: `An ${input.role} account with ${input.email.trim()} already exists. Please sign in or reset your password.`,
    };
  }

  const newUser: SkillKwizUser = {
    ...input,
    email: input.email.trim(),
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    phone: input.phone.trim(),
    company: input.company?.trim(),
    id: `user-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  saveUsers([...users, newUser]);
  setSessionUser(newUser);
  return { ok: true, user: newUser };
}

export function authenticateUser(
  email: string,
  password: string,
  role?: UserRole
): { ok: true; user: SkillKwizUser } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers();
  const matches = users.filter(
    (u) => u.email.toLowerCase() === normalizedEmail
  );

  if (matches.length === 0) {
    return {
      ok: false,
      error: "No account found with this email. Please sign up first.",
    };
  }

  const roleMatch = role
    ? matches.find((u) => u.role === role)
    : matches[0];

  if (!roleMatch) {
    const existingRole = matches[0].role;
    return {
      ok: false,
      error: `This email is registered as an ${existingRole}. Switch to ${existingRole} above or sign up.`,
    };
  }

  if (roleMatch.password !== password) {
    return {
      ok: false,
      error: "Incorrect password. Please try again or use Forgot Password.",
    };
  }

  setSessionUser(roleMatch);
  return { ok: true, user: roleMatch };
}

export function findUserByEmail(
  email: string,
  role?: UserRole
): SkillKwizUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers();
  return (
    users.find(
      (u) =>
        u.email.toLowerCase() === normalizedEmail &&
        (!role || u.role === role)
    ) ?? null
  );
}

export function updateUserPassword(
  email: string,
  newPassword: string,
  role?: UserRole
): { ok: true; user: SkillKwizUser } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers();
  let updated: SkillKwizUser | null = null;

  const nextUsers = users.map((u) => {
    if (
      u.email.toLowerCase() === normalizedEmail &&
      (!role || u.role === role)
    ) {
      updated = { ...u, password: newPassword };
      return updated;
    }
    return u;
  });

  if (!updated) {
    return {
      ok: false,
      error: "No matching account found for this email address.",
    };
  }

  saveUsers(nextUsers);
  return { ok: true, user: updated };
}

export function updateUserProfile(
  email: string,
  role: UserRole,
  updates: Partial<
    Pick<
      SkillKwizUser,
      "firstName" | "lastName" | "company" | "department" | "phone" | "avatar"
    >
  >
): SkillKwizUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers();
  let updated: SkillKwizUser | null = null;
  const nextUsers = users.map((u) => {
    if (u.email.toLowerCase() === normalizedEmail && u.role === role) {
      updated = { ...u, ...updates };
      return updated;
    }
    return u;
  });
  if (updated) {
    saveUsers(nextUsers);
    setSessionUser(updated);
  }
  return updated;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function generateDemoOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

/**
 * Compresses an uploaded image file to a 192x192 square JPEG Data URL (~6-15 KB)
 * so it fits cleanly inside browser localStorage.
 */
export function compressAvatarImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please select an image file (JPG, PNG, or WebP)."));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      reject(new Error("Image is too large (max 10 MB before compression)."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const size = 192;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported in this browser."));
          return;
        }

        // Center-crop square
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
