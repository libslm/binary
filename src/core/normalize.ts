/**
 * Normalizes a number to an unsigned value of the specified bit width.
 *
 * For a width of 32 bits, uses unsigned right shift to preserve the full
 * unsigned 32-bit range. For other widths, masks off bits above the
 * specified width.
 *
 * @param value - Number to normalize.
 * @param width - Bit width of the resulting value.
 * @returns The normalized unsigned value.
 */
export function normalize(value: number, width: number): number {
    if (width === 32) return value >>> 0;
    return value & ((2 ** width) - 1);
}