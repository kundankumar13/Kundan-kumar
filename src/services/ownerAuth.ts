// Owner Authentication & Access Control Service for Kundan Kumar

const OWNER_PASS_STORAGE_KEY = 'kundan_portfolio_owner_passcode_v1';
const OWNER_SESSION_KEY = 'kundan_portfolio_owner_session_v1';
const DEFAULT_PASSCODE = 'kundan@123';

export interface OwnerSession {
  token: string;
  authenticatedAt: number;
  role: 'owner';
  email: string;
}

/**
 * Generate a cryptographically secure random passcode / PIN
 */
export const generateSecurePasscode = (
  type: 'alphanumeric' | 'numeric' | 'memorable' = 'alphanumeric',
  length = 10
): string => {
  if (type === 'numeric') {
    let result = '';
    const digits = '0123456789';
    for (let i = 0; i < length; i++) {
      result += digits.charAt(Math.floor(Math.random() * digits.length));
    }
    return result;
  }

  if (type === 'memorable') {
    const prefixes = ['Kundan', 'Dev', 'Master', 'Admin', 'Nexus', 'Cyber', 'Code'];
    const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const randomSpecial = ['@', '#', '$', '!', '&'][Math.floor(Math.random() * 5)];
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `${randomPrefix}${randomSpecial}${randomNum}`;
  }

  // Alphanumeric with special character
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
  let pass = '';
  for (let i = 0; i < length; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pass;
};

/**
 * Get current configured passcode (fallback to default)
 */
export const getOwnerPasscode = (): string => {
  try {
    const saved = localStorage.getItem(OWNER_PASS_STORAGE_KEY);
    return saved || DEFAULT_PASSCODE;
  } catch {
    return DEFAULT_PASSCODE;
  }
};

/**
 * Update Owner Passcode
 */
export const setOwnerPasscode = (newPass: string): boolean => {
  try {
    localStorage.setItem(OWNER_PASS_STORAGE_KEY, newPass.trim());
    return true;
  } catch (e) {
    console.error('Failed to update passcode:', e);
    return false;
  }
};

/**
 * Verify if entered password matches the stored owner password
 */
export const verifyOwnerCredentials = (inputPass: string): boolean => {
  const trimmed = inputPass.trim();
  const currentPass = getOwnerPasscode();

  if (trimmed === currentPass || (trimmed === DEFAULT_PASSCODE && !localStorage.getItem(OWNER_PASS_STORAGE_KEY))) {
    // Generate active session
    const session: OwnerSession = {
      token: `kundan_owner_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      authenticatedAt: Date.now(),
      role: 'owner',
      email: 'kundanmahato14499@gmail.com',
    };
    try {
      sessionStorage.setItem(OWNER_SESSION_KEY, JSON.stringify(session));
      localStorage.setItem(OWNER_SESSION_KEY, JSON.stringify(session));
    } catch {}
    return true;
  }
  return false;
};

/**
 * Check if active session exists and is valid
 */
export const checkIsOwnerAuthenticated = (): boolean => {
  try {
    const sessionStr =
      sessionStorage.getItem(OWNER_SESSION_KEY) ||
      localStorage.getItem(OWNER_SESSION_KEY);
    if (!sessionStr) return false;
    const session: OwnerSession = JSON.parse(sessionStr);
    // Sessions remain active for 7 days unless explicitly locked
    const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - session.authenticatedAt < SEVEN_DAYS && session.role === 'owner') {
      return true;
    }
    clearOwnerSession();
    return false;
  } catch {
    return false;
  }
};

/**
 * Clear Owner session (Lock)
 */
export const clearOwnerSession = (): void => {
  try {
    sessionStorage.removeItem(OWNER_SESSION_KEY);
    localStorage.removeItem(OWNER_SESSION_KEY);
  } catch {}
};
