const allowedDomains = new Set(['ucr.edu', 'student.ucr.edu']);

/** Lowercased address on ucr.edu or student.ucr.edu, or null otherwise. */
export function ucrEmail(email: string | null | undefined): string | null {
  const normalized = email?.trim().toLowerCase() ?? '';
  const at = normalized.lastIndexOf('@');
  if (at < 1) return null;
  if (!allowedDomains.has(normalized.slice(at + 1))) return null;
  return normalized;
}
