import { binaryFactory } from "./factory.js";

//##################################################################################################################
//#
//#         Brandings
//#
//##################################################################################################################

/**
 * Unique symbol used to brand binary values with their bit width.
 *
 * @internal
 */
declare const binary: unique symbol;

//##################################################################################################################
//#
//#         Types
//#
//##################################################################################################################

/**
 * Represents a fixed-width binary value.
 *
 * The value remains a JavaScript number at runtime, while the brand
 * distinguishes values of different widths at compile time.
 *
 * @template Width - Number of bits in the binary value.
 */
export type Binary<Width extends number> = number & {
    readonly [binary]: Width;
};

/** Represents a single-bit value. */
export type Bit = Binary<1>;

/** Represents a four-bit value. */
export type Nibble = Binary<4>;

/** Represents an eight-bit value. */
export type Byte = Binary<8>;

/** Represents a sixteen-bit value. */
export type Word = Binary<16>;

/** Represents a thirty-two-bit value. */
export type Dword = Binary<32>;

/**
 * Generates a union of valid bit indices from `0` to `Width - 1`.
 *
 * @template Width - Number of bits in the binary value.
 * @template Acc - Accumulator used to generate the index union.
 */
export type BinaryIndex<Width extends number, Acc extends number[] = []> = Acc["length"] extends Width ? Acc[number] : BinaryIndex<Width, [...Acc, Acc["length"]]>;

/** Lowercase alias for {@link Bit}. */
export type bit = Bit;

/** Lowercase alias for {@link Nibble}. */
export type nibble = Nibble;

/** Lowercase alias for {@link Byte}. */
export type byte = Byte;

/** Lowercase alias for {@link Word}. */
export type word = Word;

/** Lowercase alias for {@link Dword}. */
export type dword = Dword;

//##################################################################################################################
//#
//#         Factories
//#
//##################################################################################################################

/** Factory for creating and operating on single-bit values. */
export const bit = binaryFactory(1);

/** Factory for creating and operating on four-bit values. */
export const nibble = binaryFactory(4);

/** Factory for creating and operating on eight-bit values. */
export const byte = binaryFactory(8);

/** Factory for creating and operating on sixteen-bit values. */
export const word = binaryFactory(16);

/** Factory for creating and operating on thirty-two-bit values. */
export const dword = binaryFactory(32);