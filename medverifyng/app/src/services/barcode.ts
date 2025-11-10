/**
 * Barcode scanning service with cooldown and duplicate prevention
 */

let lastScannedCode: string | null = null;
let lastScanTime = 0;
const SCAN_COOLDOWN_MS = 2000; // 2 second cooldown

/**
 * Process a scanned barcode with duplicate prevention
 * Returns the code if valid and not a duplicate within cooldown
 */
export function processBarcodeScan(
  code: string
): { valid: boolean; code?: string; reason?: string } {
  const now = Date.now();

  if (code === lastScannedCode && now - lastScanTime < SCAN_COOLDOWN_MS) {
    return {
      valid: false,
      reason: 'Duplicate scan detected. Please wait.',
    };
  }

  lastScannedCode = code;
  lastScanTime = now;

  return { valid: true, code };
}

/**
 * Reset scan state
 */
export function resetScanState(): void {
  lastScannedCode = null;
  lastScanTime = 0;
}
