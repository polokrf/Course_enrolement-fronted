const PENDING_ENROLLMENT_KEY = "coursehub.pendingCheckoutEnrollmentId";

export function rememberPendingEnrollment(enrollmentId: string) {
  try {
    window.sessionStorage.setItem(PENDING_ENROLLMENT_KEY, enrollmentId);
  } catch {
    // Ignore storage failures so checkout can still continue.
  }
}

export function getPendingEnrollmentId(): string | null {
  try {
    return window.sessionStorage.getItem(PENDING_ENROLLMENT_KEY);
  } catch {
    return null;
  }
}

export function clearPendingEnrollment() {
  try {
    window.sessionStorage.removeItem(PENDING_ENROLLMENT_KEY);
  } catch {
    // Ignore storage failures.
  }
}
