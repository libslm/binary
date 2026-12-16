import { describe, expect, test } from '@jest/globals';
import { dword } from '../../src/index.ts';

describe('Dword boundaries', () => {
    test('preserves 0x80000000 as unsigned', () => {
        expect(dword(0x80000000)).toBe(2147483648);
    });

    test('preserves 0xFFFFFFFF as unsigned', () => {
        expect(dword(0xFFFFFFFF)).toBe(4294967295);
    });

    test('preserves a mixed bit pattern', () => {
        expect(dword(0xDEADBEEF)).toBe(3735928559);
    });

    test('normalizes a negative one to all bits set', () => {
        expect(dword(-1)).toBe(0xFFFFFFFF);
    });

    test('wraps values above 32 bits', () => {
        expect(dword(0x100000000)).toBe(0);
    });
});