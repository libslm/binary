/**
 * Validates that a value is a safe integer.
 *
 * @param value - The value to validate.
 * @param name - The name used in the error message.
 * @throws {RangeError} If the value is not a safe integer.
 */
export function validateInteger(value: number, name: string = "Value"): void {
    if (!Number.isSafeInteger(value))
        throw new RangeError(`${name} must be a safe integer.`);
}

/**
 * Validates a rotation count.
 *
 * Negative counts are allowed.
 *
 * @param count - The number of bit positions to rotate.
 * @throws {RangeError} If the count is not a safe integer.
 */
export function validateCount(count: number): void {
    validateInteger(count, "Rotation count");
}

/**
 * Validates a zero-based bit position within a fixed-width value.
 *
 * @param position - The bit position to validate.
 * @param width - The width of the binary value in bits.
 * @throws {RangeError} If the position is not a safe integer or is outside the valid range.
 */
export function validatePosition(position: number, width: number): void {
    validateInteger(position, "Bit position");
    if (position < 0 || position >= width) throw new RangeError(`Bit position must be between 0 and ${width - 1}.`);
}

/**
 * Validates that a part width is a positive integer that divides the target width evenly.
 *
 * @param partWidth - The width of each part in bits.
 * @param targetWidth - The width of the resulting binary value in bits.
 * @throws {RangeError} If either width is not a safe integer or the part width is invalid.
 */
export function validatePartWidth(partWidth: number, targetWidth: number): void {
    validateInteger(partWidth, "Part width");
    validateInteger(targetWidth, "Target width");
    if (partWidth <= 0 || targetWidth <= 0 || targetWidth % partWidth !== 0) throw new RangeError("Invalid part width.");
}

/**
 * Validates the number of parts required to fill a target binary value.
 *
 * @param actualCount - The number of parts supplied.
 * @param partWidth - The width of each part in bits.
 * @param targetWidth - The width of the target binary value in bits.
 * @throws {RangeError} If the count is not a safe integer, the widths are incompatible,
 * or the number of parts does not match the expected count.
 */
export function validatePartCount(actualCount: number, partWidth: number, targetWidth: number): void {
    validateInteger(actualCount, "Actual count");
    validatePartWidth(partWidth, targetWidth);
    const expectedCount = targetWidth / partWidth;
    if (actualCount !== expectedCount) throw new RangeError(`Expected ${expectedCount} parts, received ${actualCount}.`);
}

/**
 * Validates that a bit width represents a whole number of bytes.
 *
 * @param width - Bit width to validate.
 * @throws {RangeError} If the width is not a positive safe integer divisible by 8.
 */
export function validateByteWidth(width: number): void {
    if (!Number.isSafeInteger(width) || width <= 0 || width % 8 !== 0) 
        throw new RangeError(`Expected a positive byte-aligned width, received ${width}.`);
}

/**
 * Validates that an array contains the expected number of valid bytes.
 *
 * @param bytes - Bytes to validate.
 * @param expectedLength - Required number of bytes.
 * @throws {RangeError} If the array has an unexpected length or contains an invalid byte.
 */
export function validateByteArray(bytes: number[], expectedLength: number): void {
    if (bytes.length !== expectedLength) throw new RangeError(`Expected ${expectedLength} bytes, received ${bytes.length}.`);
    for (let i = 0; i < bytes.length; i++) {
        const byte = bytes[i];

        if (!Number.isInteger(byte) || byte < 0 || byte > 0xFF)
            throw new RangeError(`Expected byte at index ${i} to be an integer between 0 and 255, received ${byte}.`);
    }
}