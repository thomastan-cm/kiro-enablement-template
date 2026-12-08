// Booking references leave out letters and digits that are easy to confuse: I, O, 0 and 1.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const REF_LENGTH = 6;

export function generateBookingRef(random: () => number = Math.random): string {
  let ref = '';
  for (let i = 0; i < REF_LENGTH; i += 1) {
    ref += ALPHABET[Math.floor(random() * ALPHABET.length)];
  }
  return ref;
}

/** True when `value` looks like a booking reference, e.g. "K7QX3M". */
export function isValidBookingRef(value: string): boolean {
  return /^[A-HJ-NP-Z2-9]{6}/.test(value);
}
