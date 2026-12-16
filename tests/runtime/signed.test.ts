import { describe, expect, test } from '@jest/globals';
import { bit, nibble, byte, word, dword } from "../../src/index.ts";

describe("signed and unsigned conversions", () => {
    test("bit", () => {
        expect(bit.toSigned(bit(0))).toBe(0);
        expect(bit.toSigned(bit(1))).toBe(-1);
        expect(bit.toUnsigned(-1)).toBe(1);
    });

    test("nibble", () => {
        expect(nibble.toSigned(nibble(7))).toBe(7);
        expect(nibble.toSigned(nibble(8))).toBe(-8);
        expect(nibble.toSigned(nibble(15))).toBe(-1);
        expect(nibble.toUnsigned(-1)).toBe(15);
    });

    test("byte", () => {
        expect(byte.toSigned(byte(127))).toBe(127);
        expect(byte.toSigned(byte(128))).toBe(-128);
        expect(byte.toSigned(byte(255))).toBe(-1);
        expect(byte.toUnsigned(-128)).toBe(128);
        expect(byte.toUnsigned(-1)).toBe(255);
    });

    test("word", () => {
        expect(word.toSigned(word(32767))).toBe(32767);
        expect(word.toSigned(word(32768))).toBe(-32768);
        expect(word.toSigned(word(65535))).toBe(-1);
        expect(word.toUnsigned(-1)).toBe(65535);
    });

    test("dword", () => {
        expect(dword.toSigned(dword(0x7FFFFFFF))).toBe(2147483647);
        expect(dword.toSigned(dword(0x80000000))).toBe(-2147483648);
        expect(dword.toSigned(dword(0xFFFFFFFF))).toBe(-1);
        expect(dword.toUnsigned(-1)).toBe(4294967295);
    });
});