import type { Binary, BinaryIndex } from "./index.js";
import { normalize } from "./core/normalize.js";
import { get, set, clear, toggle, not, and, or, xor, rotateLeft, rotateRight } from "./core/bitwise.js";
import type { Endianness } from "./core/conversion.js";
import { fromBytes, toBytes, toSigned, toUnsigned } from "./core/conversion.js";
import { pack, unpack } from "./core/packing.js";
import type { FormatOptions } from "./core/format.js";
import { toBinaryString, toHexString } from "./core/format.js";

//##################################################################################################################
//#
//#         Types
//#
//##################################################################################################################

/**
 * Defines the callable core of a fixed-width binary factory.
 *
 * Provides the constructor and metadata describing the binary width.
 *
 * @template Width - Number of bits in the binary value.
 *
 * @internal
 */
type BinaryFactoryCore<Width extends number> = {
    /** Creates a binary value normalized to the factory's width. */
    (value: number): Binary<Width>;

    /** Number of bits in the binary value. */
    readonly size: Width;

    /** Bitmask containing all bits set within the factory's width. */
    readonly mask: number;

    /** Mask containing only the most significant bit. */
    readonly signMask: number;
}

//##################################################################################################################
//#
//#         Core Types
//#
//##################################################################################################################

/**
 * Defines the common operations available on every binary factory.
 *
 * These methods operate on values of the factory's fixed width.
 *
 * @template Width - Number of bits in the binary value.
 *
 * @internal
 */
type BinaryMethods<Width extends number> = {
    /** Returns the bit at the specified zero-based position. */
    get(value: Binary<Width>, position: BinaryIndex<Width>): 0 | 1;

    /** Sets the bit at the specified position to 1. */
    set(value: Binary<Width>, position: BinaryIndex<Width>): Binary<Width>;

    /** Sets the bit at the specified position to 0. */
    clear(value: Binary<Width>, position: BinaryIndex<Width>): Binary<Width>;

    /** Inverts the bit at the specified position. */
    toggle(value: Binary<Width>, position: BinaryIndex<Width>): Binary<Width>;

    /** Inverts every bit within the factory's width. */
    not(value: Binary<Width>): Binary<Width>;

    /** Returns the bitwise AND of two values. */
    and(a: Binary<Width>, b: Binary<Width>): Binary<Width>;

    /** Returns the bitwise OR of two values. */
    or(a: Binary<Width>, b: Binary<Width>): Binary<Width>;

    /** Returns the bitwise XOR of two values. */
    xor(a: Binary<Width>, b: Binary<Width>): Binary<Width>;

    /** Rotates the bits to the left by the specified count. */
    rotateLeft(value: Binary<Width>, count: number): Binary<Width>;

    /** Rotates the bits to the right by the specified count. */
    rotateRight(value: Binary<Width>, count: number): Binary<Width>;

    /** Interprets the value as a signed two's-complement integer. */
    toSigned(value: Binary<Width>): number;

    /** Converts a number to its unsigned fixed-width representation. */
    toUnsigned(value: number): Binary<Width>;

    /** Formats the value as a fixed-width binary string. */
    toBinaryString(value: Binary<Width>, options?: FormatOptions): string;

    /** Formats the value as a fixed-width hexadecimal string. */
    toHexString(value: Binary<Width>, options?: FormatOptions): string;
}

//##################################################################################################################
//#
//#         Packing Types
//#
//##################################################################################################################

/**
 * Bit widths supported by packing and unpacking operations.
 *
 * @internal
 */
type PackableWidth = 4 | 8 | 16 | 32;

/**
 * Defines the packing and unpacking operations for a binary factory.
 *
 * Parts are supplied or returned using a factory of a compatible width.
 *
 * @template Width - Number of bits in the target binary value.
 *
 * @internal
 */
type PackingMethods<Width extends number> = {
    /**
     * Combines smaller binary values into one fixed-width value.
     *
     * @param partType - Factory defining the width of each part.
     * @param values - Values to pack, in most-significant-part-first order.
     * @returns The combined binary value.
     */
    pack<PartWidth extends number>(partType: BinaryFactoryCore<PartWidth>, ...values: Binary<PartWidth>[]): Binary<Width>;

    /**
     * Splits a fixed-width value into smaller binary values.
     *
     * @param value - Value to unpack.
     * @param partType - Factory defining the width of each part.
     * @returns Parts in most-significant-part-first order.
     */
    unpack<PartWidth extends number>(value: Binary<Width>, partType: BinaryFactoryCore<PartWidth>): Binary<PartWidth>[];
}

//##################################################################################################################
//#
//#         Byte Conversion Types
//#
//##################################################################################################################

/**
 * Bit widths that can be converted directly to and from byte arrays.
 *
 * A byte-aligned width must be a multiple of 8.
 *
 * @internal
 */
type ByteAlignedWidth = 8 | 16 | 32;

/**
 * Defines byte conversion operations for a fixed-width binary factory.
 *
 * Byte arrays use big-endian ordering by default. Little-endian ordering
 * can be selected explicitly.
 *
 * @template Width - Number of bits in the binary value.
 *
 * @internal
 */
type ByteConversionMethods<Width extends number> = {
    /**
     * Converts a binary value into an array of bytes.
     *
     * @param value - Value to convert.
     * @param endianness - Byte ordering; defaults to `"big-endian"`.
     * @returns The bytes representing the value.
     */
    toBytes(value: Binary<Width>, endianness?: Endianness): number[];

    /**
     * Creates a binary value from an array of bytes.
     *
     * @param bytes - Bytes representing the value.
     * @param endianness - Byte ordering; defaults to `"big-endian"`.
     * @returns The resulting fixed-width binary value.
     */
    fromBytes(bytes: number[], endianness?: Endianness): Binary<Width>;
}

//##################################################################################################################
//#
//#         Factory Types
//#
//##################################################################################################################

/**
 * Represents a complete fixed-width binary factory.
 *
 * Combines the callable core with the standard binary operations.
 *
 * @template Width - Number of bits in the binary value.
 *
 * @internal
 */
type BinaryFactory<Width extends number> = BinaryFactoryCore<Width> & BinaryMethods<Width>;

/**
 * A binary factory with packing and unpacking capabilities.
 *
 * @template Width - Number of bits in the target binary value.
 *
 * @internal
 */
type PackableBinaryFactory<Width extends PackableWidth> = BinaryFactory<Width> & PackingMethods<Width>;

/**
 * A binary factory with byte conversion capabilities.
 *
 * @template Width - Number of bits in the binary value.
 *
 * @internal
 */
type ByteConvertibleBinaryFactory<Width extends ByteAlignedWidth> = BinaryFactory<Width> & ByteConversionMethods<Width>;

/**
 * A binary factory supporting both packing and byte conversions.
 *
 * @template Width - Number of bits in the binary value.
 *
 * @internal
 */
type PackableByteConvertibleBinaryFactory<Width extends ByteAlignedWidth> = PackableBinaryFactory<Width> & ByteConvertibleBinaryFactory<Width>;

//##################################################################################################################
//#
//#         Factories
//#
//##################################################################################################################

/**
 * Creates a fixed-width binary factory with the core binary operations.
 * 
 * The returned factory is callable and exposes its width, bitmask,
 * sign mask, bitwise operations, rotations, signed conversion, and formatting.
 * 
 * @template Width - Number of bits in the binary value.
 * @param width - Number of bits supported by the factory.
 * @returns A factory with the core binary operations.
 */
export function binaryCoreFactory<const Width extends number>(width: Width): BinaryFactory<Width> {
    const mask = 2 ** width - 1;
    const signMask = 2 ** (width - 1);

    const constructor: BinaryFactoryCore<Width> = Object.assign(
        (value: number): Binary<Width> => normalize(value, width) as Binary<Width>,
        { size: width, mask, signMask }
    );

    const methods: BinaryMethods<Width> = {
        get: (value, position) => get(value, position, width),
        set: (value, position) => set(value, position, width) as Binary<Width>,
        clear: (value, position) => clear(value, position, width) as Binary<Width>,
        toggle: (value, position) => toggle(value, position, width) as Binary<Width>,

        not: value => not(value, width) as Binary<Width>,
        and: (a, b) => and(a, b, width) as Binary<Width>,
        or: (a, b) => or(a, b, width) as Binary<Width>,
        xor: (a, b) => xor(a, b, width) as Binary<Width>,

        rotateLeft: (value, count) => rotateLeft(value, count, width) as Binary<Width>,
        rotateRight: (value, count) => rotateRight(value, count, width) as Binary<Width>,

        toSigned: value => toSigned(value, width),
        toUnsigned: value => toUnsigned(value, width) as Binary<Width>,

        toBinaryString: (value, options) => toBinaryString(value, width, options),
        toHexString: (value, options) => toHexString(value, width, options),
    };

    return Object.assign(constructor, methods);
}

/**
 * Adds packing and unpacking operations to a binary factory.
 * 
 * Parts are packed and unpacked in most-significant-part-first order.
 * The supplied factory is extended in place.
 * 
 * @template Width - Number of bits in the target binary value.
 * @param factory - Factory to extend.
 * @returns The supplied factory with packing and unpacking operations.
*/
export function packableBinaryFactory<const Width extends PackableWidth>(factory: BinaryFactory<Width>): PackableBinaryFactory<Width> {
    const methods: PackingMethods<Width> = {
        pack: <PartWidth extends number>(partType: BinaryFactoryCore<PartWidth>, ...values: Binary<PartWidth>[]) => pack(values, partType.size, factory.size) as Binary<Width>,
        unpack: <PartWidth extends number>(value: Binary<Width>, partType: BinaryFactoryCore<PartWidth>) => unpack(value, partType.size, factory.size).map(part => partType(part)),
    };

    return Object.assign(factory, methods);
}

/**
 * Adds byte conversion operations to a binary factory.
 * 
 * Byte conversions use big-endian ordering by default. The supplied
 * factory is extended in place.
 * 
 * @template Width - Byte-aligned width of the binary value.
 * @param factory - Factory to extend.
 * @returns The supplied factory with byte conversion operations.
*/
export function byteConvertibleBinaryFactory<const Width extends ByteAlignedWidth>(factory: BinaryFactory<Width>): ByteConvertibleBinaryFactory<Width> {
    const methods: ByteConversionMethods<Width> = {
        toBytes: (value, endianness) => toBytes(value, factory.size, endianness),
        fromBytes: (bytes, endianness) => fromBytes(bytes, factory.size, endianness) as Binary<Width>,
    }

    return Object.assign(factory, methods);
}

/**
 * Adds packing, unpacking, and byte conversion operations to a binary factory.
 * 
 * The supplied factory is extended in place with both capabilities.
 * Byte conversions use big-endian ordering by default.
 * 
 * @template Width - Byte-aligned width of the binary value.
 * @param factory - Factory to extend.
 * @returns The supplied factory with packing and byte conversion operations.
*/
export function packableByteConvertibleBinaryFactory<const Width extends ByteAlignedWidth>(factory: BinaryFactory<Width>,): PackableByteConvertibleBinaryFactory<Width> {
    packableBinaryFactory(factory);
    byteConvertibleBinaryFactory(factory);

    return factory as PackableByteConvertibleBinaryFactory<Width>;
}

//##################################################################################################################
//#
//#         Main Factory
//#
//##################################################################################################################

/**
 * Creates a one-bit binary factory with core operations.
 *
 * @param width - Must be `1`.
 * @returns A binary factory without packing or byte conversion methods.
 */
export function binaryFactory(width: 1): BinaryFactory<1>;

/**
 * Creates a four-bit binary factory with packing and unpacking operations.
 *
 * @param width - Must be `4`.
 * @returns A packable binary factory.
 */
export function binaryFactory(width: 4): PackableBinaryFactory<4>;

/**
 * Creates a byte-aligned binary factory with packing and byte conversion
 * operations.
 *
 * @template Width - Width of the binary value: `8`, `16`, or `32` bits.
 * @param width - Number of bits in the binary value.
 * @returns A factory with core operations, packing, and byte conversions.
 */
export function binaryFactory<const Width extends ByteAlignedWidth>(width: Width): PackableByteConvertibleBinaryFactory<Width>;

/**
 * Creates a fixed-width binary factory with capabilities appropriate
 * for the requested width.
 *
 * One-bit values receive core operations, four-bit values additionally
 * support packing, and byte-aligned values support both packing and
 * byte conversions.
 *
 * @param width - Supported width in bits: `1`, `4`, `8`, `16`, or `32`.
 * @returns A factory with the capabilities supported by the requested width.
 */
export function binaryFactory(width: 1 | PackableWidth):BinaryFactory<1> | PackableBinaryFactory<4> | PackableByteConvertibleBinaryFactory<ByteAlignedWidth> {
    if (width === 1) return binaryCoreFactory(1);
    if (width === 4) return packableBinaryFactory(binaryCoreFactory(4));
    return packableByteConvertibleBinaryFactory(binaryCoreFactory(width));
}