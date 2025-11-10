/**
 * Accessibility helpers
 */

export function getAccessibilityLabel(
  label: string,
  hint?: string
): { accessibilityLabel: string; accessibilityHint?: string } {
  return {
    accessibilityLabel: label,
    ...(hint && { accessibilityHint: hint }),
  };
}

export function announceForAccessibility(message: string): void {
  // In React Native, use AccessibilityInfo.announceForAccessibility
  // Placeholder for now
  console.log('[A11Y Announce]:', message);
}
