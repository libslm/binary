import { describe, expect, test } from '@jest/globals';
import { byte, dword } from "../../src/index.ts";

describe("byte rotations", () => {
    test("rotates left", () => {
        expect(byte.rotateLeft(byte(0x95), 1)).toBe(0x2B);
    });

    test("rotates right", () => {
        expect(byte.rotateRight(byte(0x95), 1)).toBe(0xCA);
    });

    test("a full-width rotation preserves the value", () => {
        expect(byte.rotateLeft(byte(0x95), 8)).toBe(0x95);
        expect(byte.rotateRight(byte(0x95), 8)).toBe(0x95);
    });

    test("rotation counts wrap around the width", () => {
        expect(byte.rotateLeft(byte(0x95), 9)).toBe(0x2B);
    });

    test("negative counts rotate in the opposite direction", () => {
        expect(byte.rotateLeft(byte(0x95), -1)).toBe(0xCA);
        expect(byte.rotateRight(byte(0x95), -1)).toBe(0x2B);
    });

    test("rejects fractional counts", () => {
        expect(() => byte.rotateLeft(byte(1), 1.5)).toThrow(RangeError);
        expect(() => byte.rotateRight(byte(1), 1.5)).toThrow(RangeError);
    });
});

describe("dword rotations", () => {
    test("rotates the highest bit to the lowest", () => {
        expect(dword.rotateLeft(dword(0x80000000), 1)).toBe(1);
    });

    test("rotates the lowest bit to the highest", () => {
        expect(dword.rotateRight(dword(1), 1)).toBe(0x80000000);
    });

    test("keeps results unsigned", () => {
        expect(dword.rotateLeft(dword(0xFFFFFFFF), 1)).toBe(0xFFFFFFFF);
    });
});