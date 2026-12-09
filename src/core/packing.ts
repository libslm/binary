import { normalize } from "./normalize.js";
import { validatePartCount, validatePartWidth } from "./validate.js";

/**
 * Packs smaller values into a single fixed-width binary value.
 *
 * Values are packed in most-significant-part-first order. Each value is
 * normalized to the specified part width before being packed, and the
 * result is normalized to the target width.
 *
 * @param values - The values to pack, ordered from most significant to least significant.
 * @param partWidth - The width of each part in bits.
 * @param targetWidth - The width of the resulting value in bits.
 * @returns The packed binary value.
 * @throws {RangeError} If the widths are invalid or the number of values does not match the expected count.
 */
export function pack(values: number[], partWidth: number, targetWidth: number): number {
    validatePartCount(values.length, partWidth, targetWidth);

    let result = 0;

    for (const value of values) {
        result = result * 2 ** partWidth + normalize(value, partWidth);
    }

    return normalize(result, targetWidth);
}

/**
 * Unpacks a fixed-width binary value into smaller values.
 *
 * Parts are returned in most-significant-part-first order. The input value
 * is normalized to the target width before unpacking.
 *
 * @param value - The value to unpack.
 * @param partWidth - The width of each part in bits.
 * @param targetWidth - The width of the input value in bits.
 * @returns An array of unpacked values, ordered from most significant to least significant.
 * @throws {RangeError} If either width is not a positive safe integer or the part width does not divide the target width evenly.
 */
export function unpack(value: number, partWidth: number, targetWidth: number): number[] {
    validatePartWidth(partWidth, targetWidth);

    const count = targetWidth / partWidth;
    const mask = 2 ** partWidth - 1;
    const normalized = normalize(value, targetWidth);
    const result = new Array<number>(count);

    for (let i = 0; i < count; i++) {
        const shift = (count - 1 - i) * partWidth;
        result[i] = Math.floor(normalized / 2 ** shift) & mask;
    }

    return result;
}