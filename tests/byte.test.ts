import {byte} from '../src/index';

describe('Testing functionality', () => {
    const zero          = byte(0x00);
    const max           = byte(0xFF);
    const half          = byte(0x7F);
    const overflow0     = byte(0xFFFE);
    const overflow1     = byte(0xFFFF);
    const toArray       = byte.toArray(max);
    const toBinary      = byte.toBinary(half);
    const toHexadecimal = byte.toHexadecimal(half);
    const toString      = byte.toString(half);
    const toSigned      = byte.toSigned(max);
    const valueOf       = byte.valueOf(max);
    const fromArray     = byte.fromArray([1,1,1,1,1,1,1,1]);
    const get0          = byte.get(half, 7);
    const get1          = byte.get(half, 0);
    const set           = byte.set(zero, 7, true);

    test('CREATE zero',       () => expect(zero)         .toBe(0));
    test('CREATE max',        () => expect(max)          .toBe(255));
    test('CREATE half',       () => expect(half)         .toBe(127));
    test('CREATE overflow 1', () => expect(overflow0)    .toBe(254));
    test('CREATE overflow 2', () => expect(overflow1)    .toBe(255));
    test('toArray',           () => expect(toArray)      .toStrictEqual([1,1,1,1,1,1,1,1]));
    test('toBinary',          () => expect(toBinary)     .toBe('01111111'));
    test('toHexadecimal',     () => expect(toHexadecimal).toBe('7F'));
    test('toString',          () => expect(toString)     .toBe('1111111'));
    test('toSigned',          () => expect(toSigned)     .toBe(-127));
    test('valueOf',           () => expect(valueOf)      .toBe(255));
    test('fromArray',         () => expect(fromArray)    .toBe(255));
    test('get half[7]',       () => expect(get0)         .toBe(false));
    test('get half[0]',       () => expect(get1)         .toBe(true));
    test('set',               () => expect(set)          .toBe(128));
});