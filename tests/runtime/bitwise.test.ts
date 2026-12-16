import { describe, expect, test } from '@jest/globals';
import { byte, dword } from "../../src/index.ts";

describe("byte bitwise operations", () => {
    test("get reads a bit, least-significant bit first", () => {
        expect(byte.get(byte(0b10000101), 0)).toBe(1);
        expect(byte.get(byte(0b10000101), 2)).toBe(1);
        expect(byte.get(byte(0b10000101), 7)).toBe(1);
        expect(byte.get(byte(0b10000101), 1)).toBe(0);
    });

    test("set sets a bit", () => {
        expect(byte.set(byte(0), 3)).toBe(0b00001000);
    });

    test("clear clears a bit", () => {
        expect(byte.clear(byte(0xFF), 3)).toBe(0xF7);
    });

    test("toggle flips a bit", () => {
        expect(byte.toggle(byte(0), 3)).toBe(0b00001000);
        expect(byte.toggle(byte(0b00001000), 3)).toBe(0);
    });

    test("not flips bits within the width", () => {
        expect(byte.not(byte(0))).toBe(0xFF);
        expect(byte.not(byte(0xFF))).toBe(0);
    });

    test("and combines bits", () => {
        expect(byte.and(byte(0b1100), byte(0b1010))).toBe(0b1000);
    });

    test("or combines bits", () => {
        expect(byte.or(byte(0b1100), byte(0b0011))).toBe(0b1111);
    });

    test("xor combines bits", () => {
        expect(byte.xor(byte(0b1100), byte(0b1010))).toBe(0b0110);
    });
});

describe("dword unsigned bitwise behavior", () => {
    test("not preserves the unsigned 32-bit result", () => {
        expect(dword.not(dword(0))).toBe(0xFFFFFFFF);
    });

    test("and preserves values above the signed boundary", () => {
        expect(
            dword.and(dword(0xFFFFFFFF), dword(0x80000000)),
        ).toBe(0x80000000);
    });

    test("xor preserves unsigned results", () => {
        expect(
            dword.xor(dword(0xFFFFFFFF), dword(0x7FFFFFFF)),
        ).toBe(0x80000000);
    });
});