import {bit} from '../src/index';

describe('Testing functionality', () => {
    const zero          = bit(0x0);
    const max           = bit(0x1);
    const half          = bit(0x0);
    const overflow0     = bit(0xE);
    const overflow1     = bit(0xF);
    const toArray       = bit.toArray(max);
    const toBinary      = bit.toBinary(half);
    const toHexadecimal = bit.toHexadecimal(half);
    const toString      = bit.toString(half);
    const toSigned      = bit.toSigned(max);
    const valueOf       = bit.valueOf(max);
    const fromArray     = bit.fromArray([1]);
    const get0          = bit.get(half, 0);
    const get1          = bit.get(max, 0);
    const set           = bit.set(zero, 0, true);

    test('CREATE zero',       () => expect(zero)         .toBe(0));
    test('CREATE max',        () => expect(max)          .toBe(1));
    test('CREATE half',       () => expect(half)         .toBe(0));
    test('CREATE overflow 1', () => expect(overflow0)    .toBe(0));
    test('CREATE overflow 2', () => expect(overflow1)    .toBe(1));
    test('toArray',           () => expect(toArray)      .toStrictEqual([1]));
    test('toBinary',          () => expect(toBinary)     .toBe('0'));
    test('toHexadecimal',     () => expect(toHexadecimal).toBe('0'));
    test('toString',          () => expect(toString)     .toBe('0'));
    test('toSigned',          () => expect(toSigned)     .toBe(-0));
    test('valueOf',           () => expect(valueOf)      .toBe(1));
    test('fromArray',         () => expect(fromArray)    .toBe(1));
    test('get half[0]',       () => expect(get0)         .toBe(false));
    test('get max[0]',        () => expect(get1)         .toBe(true));
    test('set',               () => expect(set)          .toBe(1));
});