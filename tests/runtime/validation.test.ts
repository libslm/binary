import { describe, expect, test } from '@jest/globals';
import { byte, bit } from "../../src/index.ts";

describe("bit position validation", () => {
    test("accepts the first and last valid byte positions", () => {
        expect(byte.get(byte(1), 0)).toBe(1);
        expect(byte.get(byte(0x80), 7)).toBe(1);
    });

    test("rejects positions outside the byte", () => {
        expect(() => byte.get(byte(1), -1 as never)).toThrow(RangeError);
        expect(() => byte.get(byte(1), 8 as never)).toThrow(RangeError);
    });

    test("rejects fractional positions at runtime", () => {
        expect(() => byte.get(byte(1), 1.5 as never)).toThrow(RangeError);
    });

    test("bit only accepts position zero", () => {
        expect(bit.get(bit(1), 0)).toBe(1);
        expect(() => bit.get(bit(1), 1 as never)).toThrow(RangeError);
    });
});