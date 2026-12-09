import { normalize } from "./normalize.js";
import { validatePosition, validateCount } from "./validate.js";

/**
 * Reads the bit at the specified position.
 *
 * @param value - Value to read from.
 * @param position - Zero-based bit position, where 0 is the least significant bit.
 * @param width - Bit width of the value.
 * @returns `1` if the bit is set; otherwise, `0`.
 * @throws {RangeError} If the position is outside the valid range.
 */
export function get(value: number, position: number, width: number): 0 | 1 {
    validatePosition(position, width);

    return ((value >>> position) & 1) as 0 | 1;
}

/**
 * Sets the bit at the specified position to `1`.
 *
 * @param value - Value to modify.
 * @param position - Zero-based bit position, where 0 is the least significant bit.
 * @param width - Bit width of the value.
 * @returns The value with the specified bit set, normalized to the given width.
 * @throws {RangeError} If the position is outside the valid range.
 */
export function set(value: number, position: number, width: number): number {
    validatePosition(position, width);

    return normalize(value | (1 << position), width);
}

/**
 * Sets the bit at the specified position to `0`.
 *
 * @param value - Value to modify.
 * @param position - Zero-based bit position, where 0 is the least significant bit.
 * @param width - Bit width of the value.
 * @returns The value with the specified bit cleared, normalized to the given width.
 * @throws {RangeError} If the position is outside the valid range.
 */
export function clear(value: number, position: number, width: number): number {
    validatePosition(position, width);

    return normalize(value & ~(1 << position), width);
}

/**
 * Inverts the bit at the specified position.
 *
 * @param value - Value to modify.
 * @param position - Zero-based bit position, where 0 is the least significant bit.
 * @param width - Bit width of the value.
 * @returns The value with the specified bit toggled, normalized to the given width.
 * @throws {RangeError} If the position is outside the valid range.
 */
export function toggle(value: number, position: number, width: number): number {
    validatePosition(position, width);

    return normalize(value ^ (1 << position), width);
}

/**
 * Inverts all bits within the specified width.
 *
 * @param value - Value whose bits to invert.
 * @param width - Bit width of the value.
 * @returns The bitwise complement, normalized to the given width.
 */
export function not(value: number, width: number): number {
    return normalize(~value, width);
}

/**
 * Performs a bitwise AND operation.
 *
 * @param a - First operand.
 * @param b - Second operand.
 * @param width - Bit width of the result.
 * @returns The bitwise AND of both operands, normalized to the given width.
 */
export function and(a: number, b: number, width: number): number {
    return normalize(a & b, width);
}

/**
 * Performs a bitwise OR operation.
 *
 * @param a - First operand.
 * @param b - Second operand.
 * @param width - Bit width of the result.
 * @returns The bitwise OR of both operands, normalized to the given width.
 */
export function or(a: number, b: number, width: number): number {
    return normalize(a | b, width);
}

/**
 * Performs a bitwise XOR operation.
 *
 * @param a - First operand.
 * @param b - Second operand.
 * @param width - Bit width of the result.
 * @returns The bitwise XOR of both operands, normalized to the given width.
 */
export function xor(a: number, b: number, width: number): number {
    return normalize(a ^ b, width);
}

/**
 * Rotates the bits of a value to the left within the specified width.
 *
 * Bits shifted beyond the most significant position wrap around to the
 * least significant position. Counts greater than the width are reduced
 * modulo the width.
 *
 * @param value - Value whose bits to rotate.
 * @param count - Number of positions to rotate; negative counts rotate right.
 * @param width - Bit width of the value.
 * @returns The rotated value, normalized to the given width.
 * @throws {RangeError} If the rotation count is not a valid integer.
 */
export function rotateLeft(value: number, count: number, width: number): number {
    validateCount(count);

    const shift = ((count % width) + width) % width;
    const normalized = normalize(value, width);

    if (shift === 0) return normalized;
    return normalize((normalized << shift) | (normalized >>> (width - shift)), width);
}

/**
 * Rotates the bits of a value to the right within the specified width.
 *
 * Bits shifted beyond the least significant position wrap around to the
 * most significant position. Counts greater than the width are reduced
 * modulo the width.
 *
 * @param value - Value whose bits to rotate.
 * @param count - Number of positions to rotate; negative counts rotate left.
 * @param width - Bit width of the value.
 * @returns The rotated value, normalized to the given width.
 * @throws {RangeError} If the rotation count is not a valid integer.
 */
export function rotateRight(value: number, count: number, width: number): number {
    validateCount(count);

    const shift = ((count % width) + width) % width;
    const normalized = normalize(value, width);

    if (shift === 0) return normalized;
    return normalize((normalized >>> shift) | (normalized << (width - shift)), width);
}