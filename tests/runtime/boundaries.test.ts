import { describe, expect, test } from '@jest/globals';
import { bit, nibble, byte, word, dword } from '../../src/index.ts';

describe.each([
    { name: 'bit',    width: 1,  max: 0x1,        create: bit },
    { name: 'nibble', width: 4,  max: 0xF,        create: nibble },
    { name: 'byte',   width: 8,  max: 0xFF,       create: byte },
    { name: 'word',   width: 16, max: 0xFFFF,     create: word },
    { name: 'dword',  width: 32, max: 0xFFFFFFFF, create: dword },
])('$name ($width bits)', ({ width, max, create }) => {
    test('exposes the correct width and mask', () => {
        expect(create.size).toBe(width);
        expect(create.mask).toBe(max);
    });

    test('creates zero', () => {
        expect(create(0)).toBe(0);
    });

    test('creates the maximum unsigned value', () => {
        expect(create(max)).toBe(max);
    });

    test('wraps values above the maximum', () => {
        expect(create(max + 1)).toBe(0);
    });

    test('wraps negative values', () => {
        expect(create(-1)).toBe(max);
    });
});