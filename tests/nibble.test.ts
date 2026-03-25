import {nibble} from '../src/index';

describe('Testing functionality', () => {
    const zero          = nibble(0x0);
    const max           = nibble(0xF);
    const half          = nibble(0x7);
    const overflow0     = nibble(0xFE);
    const overflow1     = nibble(0xFF);
    const toArray       = nibble.toArray(max);
    const toBinary      = nibble.toBinary(half);
    const toHexadecimal = nibble.toHexadecimal(half);
    const toString      = nibble.toString(half);
    const toSigned      = nibble.toSigned(max);
    const valueOf       = nibble.valueOf(max);
    const fromArray     = nibble.fromArray([1,1,1,1]);
    const get0          = nibble.get(half, 3);
    const get1          = nibble.get(half, 0);
    const set           = nibble.set(zero, 3, true);

    test('CREATE zero',       () => expect(zero)         .toBe(0));
    test('CREATE max',        () => expect(max)          .toBe(15));
    test('CREATE half',       () => expect(half)         .toBe(7));
    test('CREATE overflow 1', () => expect(overflow0)    .toBe(14));
    test('CREATE overflow 2', () => expect(overflow1)    .toBe(15));
    test('toArray',           () => expect(toArray)      .toStrictEqual([1,1,1,1]));
    test('toBinary',          () => expect(toBinary)     .toBe('0111'));
    test('toHexadecimal',     () => expect(toHexadecimal).toBe('7'));
    test('toString',          () => expect(toString)     .toBe('111'));
    test('toSigned',          () => expect(toSigned)     .toBe(-7));
    test('valueOf',           () => expect(valueOf)      .toBe(15));
    test('fromArray',         () => expect(fromArray)    .toBe(15));
    test('get half[3]',       () => expect(get0)         .toBe(false));
    test('get half[0]',       () => expect(get1)         .toBe(true));
    test('set',               () => expect(set)          .toBe(8));
});