import { normalize } from "./normalize.js";
import { validateByteArray, validateByteWidth, validateInteger } from "./validate.js";

/**
 * Specifies the byte order used when converting between numeric values and byte sequences.
 */
export type Endianness = "big-endian" | "little-endian";

/**
 * Interprets a value as a signed two's-complement integer of the specified bit width.
 *
 * @param value - Value to interpret.
 * @param width - Bit width of the signed integer.
 * @returns The signed integer represented by the lowest `width` bits.
 */
export function toSigned(value: number, width: number): number {
    const unsigned = normalize(value, width);
    const signMask = 2 ** (width - 1);

    return unsigned >= signMask ? unsigned - 2 ** width : unsigned;
}

/**
 * Converts a value to its unsigned representation at the specified bit width.
 *
 * Validates that the input is an integer before normalizing it to the range
 * representable by the given width.
 *
 * @param value - Integer value to convert.
 * @param width - Bit width of the unsigned integer.
 * @returns The normalized unsigned value.
 * @throws {RangeError} If the value is not an integer.
 */
export function toUnsigned(value: number, width: number): number {
    validateInteger(value);
    return normalize(value, width);
}

/**
 * Converts a fixed-width value into its byte representation.
 *
 * @param value - The value to convert.
 * @param width - The width of the value in bits.
 * @param endianness - The byte order to use. Defaults to big-endian.
 * @returns The bytes ordered according to the specified endianness.
 */
export function toBytes(value: number, width: number, endianness: Endianness = "big-endian"): number[] {
    validateByteWidth(width);

    const byteCount = width / 8;
    const normalized = normalize(value, width);
    const bytes = new Array<number>(byteCount);

    for (let i = 0; i < byteCount; i++) {
        const shift = (byteCount - 1 - i) * 8;
        bytes[i] = Math.floor(normalized / 2 ** shift) % 256;
    }

    if (endianness === "little-endian") bytes.reverse();

    return bytes;
}

/**
 * Converts a byte sequence into a fixed-width value.
 *
 * @param bytes - The bytes to convert.
 * @param width - The width of the resulting value in bits.
 * @param endianness - The byte order of the input. Defaults to big-endian.
 * @returns The resulting fixed-width value.
 */
export function fromBytes(bytes: number[], width: number, endianness: Endianness = "big-endian"): number {
    validateByteWidth(width);
    validateByteArray(bytes, width / 8);

    const orderedBytes = endianness === "little-endian" ? [...bytes].reverse() : bytes;
    let result = 0;

    for (const byte of orderedBytes) result = result * 256 + byte;

    return normalize(result, width);
}