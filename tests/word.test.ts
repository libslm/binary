import {word} from '../src/index';

describe('Testing functionality', () => {
    const zero          = word(0x0000);
    const max           = word(0xFFFF);
    const half          = word(0x7FFF);
    const overflow0     = word(0xFFFFFFFE);
    const overflow1     = word(0xFFFFFFFF);
    const toArray       = word.toArray(max);
    const toBinary      = word.toBinary(half);
    const toHexadecimal = word.toHexadecimal(half);
    const toString      = word.toString(half);
    const toSigned      = word.toSigned(max);
    const valueOf       = word.valueOf(max);
    const fromArray     = word.fromArray([1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]);
    const get0          = word.get(half, 15);
    const get1          = word.get(half, 0);
    const set           = word.set(zero, 15, true);

    test('CREATE zero',       () => expect(zero)         .toBe(0));
    test('CREATE max',        () => expect(max)          .toBe(65535));
    test('CREATE half',       () => expect(half)         .toBe(32767));
    test('CREATE overflow 1', () => expect(overflow0)    .toBe(65534));
    test('CREATE overflow 2', () => expect(overflow1)    .toBe(65535));
    test('toArray',           () => expect(toArray)      .toStrictEqual([1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]));
    test('toBinary',          () => expect(toBinary)     .toBe('0111111111111111'));
    test('toHexadecimal',     () => expect(toHexadecimal).toBe('7FFF'));
    test('toString',          () => expect(toString)     .toBe('111111111111111'));
    test('toSigned',          () => expect(toSigned)     .toBe(-32767));
    test('valueOf',           () => expect(valueOf)      .toBe(65535));
    test('fromArray',         () => expect(fromArray)    .toBe(65535));
    test('get half[15]',      () => expect(get0)         .toBe(false));
    test('get half[0]',       () => expect(get1)         .toBe(true));
    test('set',               () => expect(set)          .toBe(32768));
});