import { describe, expect, test } from '@jest/globals';
import { bit, nibble, byte, word, dword } from "../../src/index.ts";

describe.each([
    { name: "bit",    width: 1,  max: 0x1,        create: bit },
    { name: "nibble", width: 4,  max: 0xF,        create: nibble },
    { name: "byte",   width: 8,  max: 0xFF,       create: byte },
    { name: "word",   width: 16, max: 0xFFFF,     create: word },
    { name: "dword",  width: 32, max: 0xFFFFFFFF, create: dword },
])("$name factory", ({ width, max, create }) => {
    test("exposes size, mask and signMask", () => {
        expect(create.size).toBe(width);
        expect(create.mask).toBe(max);
        expect(create.signMask).toBe(2 ** (width - 1));
    });

    test("creates zero", () => {
        expect(create(0)).toBe(0);
    });

    test("creates the maximum value", () => {
        expect(create(max)).toBe(max);
    });

    test("wraps values above the maximum", () => {
        expect(create(max + 1)).toBe(0);
    });

    test("wraps -1 to the maximum value", () => {
        expect(create(-1)).toBe(max);
    });
});