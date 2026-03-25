import {dword} from '../src/index';

describe('Testing functionality', () => {
    const zero          = dword(0x0000);
    const max           = dword(0xFFFFFFFF);
    const half          = dword(0x7FFFFFFF);
    const overflow0     = dword(0xFFFFFFFFFFFE);
    const overflow1     = dword(0xFFFFFFFFFFFF);
    const toArray       = dword.toArray(max);
    const toBinary      = dword.toBinary(half);
    const toHexadecimal = dword.toHexadecimal(half);
    const toString      = dword.toString(half);
    const toSigned      = dword.toSigned(max);
    const valueOf       = dword.valueOf(max);
    const fromArray     = dword.fromArray([1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]);
    const get0          = dword.get(half, 31);
    const get1          = dword.get(half, 0);
    const set           = dword.set(zero, 31, true);

    test('CREATE zero',       () => expect(zero)         .toBe(0n));
    test('CREATE max',        () => expect(max)          .toBe(4294967295n));
    test('CREATE half',       () => expect(half)         .toBe(2147483647n));
    test('CREATE overflow 1', () => expect(overflow0)    .toBe(4294967294n));
    test('CREATE overflow 2', () => expect(overflow1)    .toBe(4294967295n));
    test('toArray',           () => expect(toArray)      .toStrictEqual([1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]));
    test('toBinary',          () => expect(toBinary)     .toBe('01111111111111111111111111111111'));
    test('toHexadecimal',     () => expect(toHexadecimal).toBe('7FFFFFFF'));
    test('toString',          () => expect(toString)     .toBe('1111111111111111111111111111111'));
    test('toSigned',          () => expect(toSigned)     .toBe(-2147483647n));
    test('valueOf',           () => expect(valueOf)      .toBe(4294967295n));
    test('fromArray',         () => expect(fromArray)    .toBe(4294967295n));
    test('get half[31]',      () => expect(get0)         .toBe(false));
    test('get half[0]',       () => expect(get1)         .toBe(true));
    test('set',               () => expect(set)          .toBe(2147483648n));
});