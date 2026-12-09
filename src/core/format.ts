import { normalize } from "./normalize.js";

/**
 * Options for formatting a binary value as a string.
 */
export interface FormatOptions {
    prefix?: boolean;
}

/**
 * Formats a value as a fixed-width binary string.
 *
 * The value is normalized to the specified width, padded with leading zeros
 * as needed, and represented using base 2.
 *
 * @param value - Value to format.
 * @param width - Bit width of the value and resulting string.
 * @param options - Formatting options.
 * @returns The binary string, optionally prefixed with `0b`.
 */
export function toBinaryString(value: number, width: number, options: FormatOptions = {}): string {
    const binary = normalize(value, width).toString(2).padStart(width, "0");

    return options.prefix ? `0b${binary}` : binary;
}

/**
 * Formats a value as an uppercase hexadecimal string.
 *
 * The value is normalized to the specified width and padded with leading
 * zeros to occupy enough hexadecimal digits to represent that width.
 *
 * @param value - Value to format.
 * @param width - Bit width of the value.
 * @param options - Formatting options.
 * @returns The uppercase hexadecimal string, optionally prefixed with `0x`.
 */
export function toHexString(value: number, width: number, options: FormatOptions = {}): string {
    const hexWidth = Math.ceil(width / 4);
    const hex = normalize(value, width).toString(16).toUpperCase().padStart(hexWidth, "0");

    return options.prefix ? `0x${hex}` : hex;
}